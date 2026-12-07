import bcrypt from "bcrypt";
import { IUser, UserType } from "../../../entities/user";
import { IUseCase, withUseCaseResponse } from "../../../../types/UseCase";
import { IUserRepository } from "../../../repositories";
import { HttpError } from "../../../../helpers/httpError";
import { DuplicateError } from "../../../../helpers/duplicateError";
import { validateNewCredentials } from "../../../../helpers/credentials";

interface IRequest {
    email: string;
    password: string;
    userType?: UserType;
}

interface IFactoryParams {
    userRepository: IUserRepository;
}

export interface IUserCreateUseCase extends IUseCase<IRequest, IUser> { }

/**
 * An admin creates a user. Works with public registration turned off (REGISTRATION_ENABLED),
 * which is how admin panels usually run. Returns no token: the admin stays logged in as themselves.
 */
export default function userCreateUseCaseFactory({
    userRepository
}: IFactoryParams): IUserCreateUseCase {
    return {
        execute: async ({ email, password, userType = "USER" }) => {
            if (userType !== "USER" && userType !== "ADMIN") {
                throw new HttpError("Invalid user type.", 400);
            }

            const normalizedEmail = validateNewCredentials(email, password);

            try {
                const user = await userRepository.create({
                    email: normalizedEmail,
                    password: await bcrypt.hash(password, 10),
                    userType,
                });

                return withUseCaseResponse(user, "User created successfully.");
            } catch (err) {
                if (err instanceof DuplicateError) {
                    throw new HttpError("Email already registered.", 409);
                }
                throw err;
            }
        }
    };
}
