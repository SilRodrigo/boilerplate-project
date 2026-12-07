jest.mock("../../../config", () => ({
    PASSWORD_MIN_LENGTH: 8,
}));

import bcrypt from "bcrypt";
import userCreateUseCaseFactory from "./useCase";
import { DuplicateError } from "../../../../helpers/duplicateError";

const makeSut = () => {
    const userRepository = {
        create: jest.fn().mockImplementation(async (data) => ({
            id: "new-user-id",
            email: data.email,
            userType: data.userType,
            createdAt: new Date(),
            updatedAt: new Date(),
        })),
    };

    const useCase = userCreateUseCaseFactory({ userRepository: userRepository as any });

    return { useCase, userRepository };
};

describe("userCreateUseCase", () => {
    it("creates a USER by default, with a hashed password and no token", async () => {
        const { useCase, userRepository } = makeSut();

        const { data } = await useCase.execute({ email: " New@Example.com ", password: "long-enough" });

        const created = userRepository.create.mock.calls[0][0];
        expect(created).toMatchObject({ email: "new@example.com", userType: "USER" });
        await expect(bcrypt.compare("long-enough", created.password)).resolves.toBe(true);
        expect(data).toEqual(expect.objectContaining({ id: "new-user-id", userType: "USER" }));
        expect(data).not.toHaveProperty("accessToken");
    });

    it("can create an ADMIN", async () => {
        const { useCase, userRepository } = makeSut();

        await useCase.execute({ email: "boss@example.com", password: "long-enough", userType: "ADMIN" });

        expect(userRepository.create.mock.calls[0][0].userType).toBe("ADMIN");
    });

    it.each([
        ["invalid email", { email: "not-an-email", password: "long-enough" }],
        ["short password", { email: "new@example.com", password: "short" }],
        ["unknown user type", { email: "new@example.com", password: "long-enough", userType: "ROOT" as any }],
    ])("refuses with 400 on %s", async (_label, input) => {
        const { useCase, userRepository } = makeSut();

        await expect(useCase.execute(input)).rejects.toMatchObject({ status: 400 });
        expect(userRepository.create).not.toHaveBeenCalled();
    });

    it("answers 409 when the email is already registered", async () => {
        const { useCase, userRepository } = makeSut();
        userRepository.create.mockRejectedValueOnce(new DuplicateError(["email"]));

        await expect(useCase.execute({ email: "taken@example.com", password: "long-enough" }))
            .rejects.toMatchObject({ status: 409 });
    });
});
