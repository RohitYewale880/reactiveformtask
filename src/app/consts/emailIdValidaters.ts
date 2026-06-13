import { AbstractControl, ValidationErrors } from '@angular/forms';

export class EmailIdValidator {

    static isEmailExist(control: AbstractControl): Promise<ValidationErrors | null> {
        const val = control.value as string;
        const promise = new Promise<ValidationErrors | null>((resolve, reject) => {
            setTimeout(() => {
                if (val === 'jhon@gmail.com') {
                    resolve({
                        emailIdExist: 'This email id is already in use'
                    });
                } else {
                    resolve(null);
                }
            }, 3000);
        });
        return promise;
    }

}