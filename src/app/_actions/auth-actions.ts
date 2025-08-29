'use server'

import { createData } from "@/core/http-service/http-service";
import { SignIn } from "../(auth)/signin/types/signin.types";
import { Problem } from "@/types/http-errors.interface";

export async function singInAction(model: SignIn) {
    try {
        const response = await createData<SignIn, string>('/signins', {
            mobile: model.mobile
        });
        return { isSuccess: true, response }
    } catch (error: unknown) {
        const err = error as Problem;
        if (err) {
            return { isSuccess: false, error: err }
        }
        return { isSuccess: false, error: {
            status: 500,
            title: '',
            detail: 'خطای ناشناخته'
        } as Problem}
    }

}