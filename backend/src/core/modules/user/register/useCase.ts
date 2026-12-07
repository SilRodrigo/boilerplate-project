import bcrypt from "bcrypt";
import { IUser } from "../../../entities/user";
import { IUseCase, withUseCaseResponse } from "../../../../types/UseCase";
import { IUserRepository } from "../../../repositories";
import { HttpError } from "../../../../helpers/httpError";
import { DuplicateError } from "../../../../helpers/duplicateError";
import { validateNewCredentials } from "../../../../helpers/credentials";
import { signAccessToken } from "../../../../libs/jwt";
import { REGISTRATION_ENABLED } from "../../../config";

interface IRequest {
    email: string;
    password: string;
}

interface IResponse {
    accessToken: string;
    user: IUser;
}

interface IFactoryParams {
    userRepository: IUserRepository;
}

export interface IUserRegisterUseCase extends IUseCase<IRequest, IResponse> { }

export default function userRegisterUseCaseFactory({
    userRepository
}: IFactoryParams): IUserRegisterUseCase {
    return {
        execute: async ({ email, password }) => {
            if (!REGISTRATION_ENABLED) {
                throw new HttpError("Registration is disabled.", 403);
            }

            const normalizedEmail = validateNewCredentials(email, password);

            let user: IUser;
            try {
                user = await userRepository.create({
                    email: normalizedEmail,
                    password: await bcrypt.hash(password, 10),
                    userType: "USER",
                });
            } catch (err) {
                if (err instanceof DuplicateError) {
                    throw new HttpError("Email already registered.", 409);
                }
                throw err;
            }

            const accessToken = await signAccessToken({ userId: user.id });

            return withUseCaseResponse({ accessToken, user }, "User registered successfully.");
        }
    };
}
