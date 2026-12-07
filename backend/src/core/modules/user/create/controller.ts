import { Response } from 'express';
import { errorResponse, successResponse } from '../../../../helpers/response';
import { IAuthController } from '../../../../types/Controller';
import { IUser } from '../../../entities/user';
import { IUserCreateUseCase } from './useCase';

interface IFactoryParams {
    userCreateUseCase: IUserCreateUseCase;
}

export interface IUserCreateController extends IAuthController<IUser> { }

/** Admin only (see user.routes.ts). */
export default function userCreateControllerFactory({
    userCreateUseCase
}: IFactoryParams): IUserCreateController {
    return {
        handle: async (request, response: Response): Promise<Response> => {
            const { email, password, userType } = request.body ?? {};

            if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
                return errorResponse(response, new Error("Email and password are required."), 400);
            }
            if (userType !== undefined && typeof userType !== 'string') {
                return errorResponse(response, new Error("Invalid user type."), 400);
            }

            try {
                const { data, message } = await userCreateUseCase.execute({ email, password, userType });

                return successResponse(response, data, message, 201);
            } catch (err: any) {
                return errorResponse(response, err);
            }
        }
    };
}
