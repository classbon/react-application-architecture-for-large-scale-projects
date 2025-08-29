'use server';

import { SignIn } from "../(auth)/signin/types/signin.types";

export async function singInAction(model: SignIn) {
    console.log(model);
}