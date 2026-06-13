import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './validaters/validaters';
import { Country } from './modal/country';
import { COUNTRIES } from './consts/country';
import { EmailIdValidator } from './consts/emailIdValidaters';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  signinform!: FormGroup
  countries !: Array<Country>
  employee = {
    username: "JonDoe",
    email: "Jon@gmail.com",
    empId: "E123",
    gender: "Male",
    password: "zaq1ZAQ!",
    confirmpassword: "zaq1ZAQ!",

    currentAddress: {
      country: "India",
      state: "maharastra",
      city: "udagir",
      pincode: "111111"
    },

    permanentAddress: {
      country: "India",
      state: "maharastra",
      city: "udagir",
      pincode: "111111"
    },

    skills: [
      "JS",
      "HTML",
      "Angular",
      "CSS",
      "TS"
    ],

    dependents: [
      {
        fullname: "John Smith",
        relationship: "Father",
        citizenship: "India",
        isTravalingWithYou: true
      },
      {
        fullname: "Jane Smith",
        relationship: "Mother",
        citizenship: "India",
        isTravalingWithYou: false
      },
      {
        fullname: "Alex Smith",
        relationship: "Brother",
        citizenship: "India",
        isTravalingWithYou: true
      }
    ]
  };

  ngOnInit(): void {
    this.createform()
    this.addressvaluechanges()
    this.countries = COUNTRIES
    this.createskill()
    this.createdependent()
    this.passwordhandler()
    this.confirmpasswordhandler()
  }

  createform() {
    this.signinform = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.onlyText)]),
      email: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.email)], [EmailIdValidator.isEmailExist]),
      empId: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.empId)]),
      gender: new FormControl(null, [Validators.required]),
      currentAddress: new FormGroup({
        country: new FormControl('', Validators.required),
        state: new FormControl('', Validators.required),
        city: new FormControl('', Validators.required),
        pincode: new FormControl('', [
          Validators.required,
          Validators.pattern('^[0-9]{6}$')
        ])
      }),
      permanentAddress: new FormGroup({
        country: new FormControl('', Validators.required),
        state: new FormControl('', Validators.required),
        city: new FormControl('', Validators.required),
        pincode: new FormControl('', [
          Validators.required,
          Validators.pattern('^[0-9]{6}$')
        ])
      }),
      skills: new FormArray([]),
      dependents: new FormArray([]),
      password: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.password)]),
      confirmpassword: new FormControl({ value: null, disabled: true })
    })
  }

  onSignIn() {
    console.log(this.signinform);
    if (this.signinform.invalid) {
      return this.signinform.markAllAsTouched()
    } else {
      console.log(this.signinform.getRawValue());
      // this.signinform.reset()
    }
  }

  get username() {
    return this.signinform.get('username') as FormControl
  }
  get email() {
    return this.signinform.get('email') as FormControl
  }
  get empId() {
    return this.signinform.get('empId') as FormControl
  }
  get gender() {
    return this.signinform.get('gender') as FormControl
  }
  get currentAddress() {
    return this.signinform.get('currentAddress') as FormGroup
  }
  get permanentAddress() {
    return this.signinform.get('permanentAddress') as FormGroup
  }
  get skills() {
    return this.signinform.get('skills') as FormArray
  }
  get dependentArr() {
    return this.signinform.get('dependents') as FormArray
  }
  get password() {
    return this.signinform.get('password') as FormControl
  }
  get confirmpassword() {
    return this.signinform.get('confirmpassword') as FormControl
  }

  isSameAddress = false
  copyAddress(eve: any) {
    this.isSameAddress = eve.target.checked;

    if (this.isSameAddress && this.currentAddress.valid) {
      this.permanentAddress.patchValue(this.currentAddress.value);
      this.permanentAddress.disable();
    } else {
      this.permanentAddress.reset();
      this.permanentAddress.enable();
    }
  }

  addressvaluechanges() {
    this.currentAddress.valueChanges.subscribe(value => {
      if (this.isSameAddress) {
        this.permanentAddress.patchValue(value);
      }
    });
  }

  createskill() {
    if (this.skills.valid && this.skills.length < 5) {
      let control = new FormControl('', Validators.required)
      this.skills.push(control)
    }
  }

  onRemoveSkill(i: number) {
    this.skills.removeAt(i)
  }

  createdependent() {
    let dependent = new FormGroup({
      fullname: new FormControl('', Validators.required),
      relationship: new FormControl('', Validators.required),
      citizenship: new FormControl('India', Validators.required),
      isTravalingWithYou: new FormControl(false, Validators.required)
    })

    this.dependentArr.push(dependent)
  }

  ondepedentRemove(i: number) {
    this.dependentArr.removeAt(i)
  }

  passwordhandler() {
    this.password.valueChanges.subscribe(res => {
      if (this.password.valid) {
        this.confirmpassword.enable()
      } else {
        this.confirmpassword.disable()
        this.confirmpassword.reset()
      }
    })
  }

  confirmpasswordhandler() {
    this.confirmpassword.valueChanges.subscribe(res => {
      let passval = this.password.value
      if (passval === res) {
        this.confirmpassword.setErrors(null)
      } else {
        this.confirmpassword.setErrors({
          passmissmatcherr: `The value of Password and confirm passworm should be same.`
        })
      }
    })
  }

  onEdit() {
    this.signinform.patchValue(this.employee)
    this.skills.clear()
    this.employee.skills.forEach(ele => {
      let control = new FormControl(ele)
      this.skills.push(control)
    })

    this.dependentArr.clear()
    this.employee.dependents.forEach(ele => {
      let formgroup = new FormGroup({
        fullname: new FormControl(ele.fullname, Validators.required),
        relationship: new FormControl(ele.relationship, Validators.required),
        citizenship: new FormControl(ele.citizenship, Validators.required),
        isTravalingWithYou: new FormControl(ele.isTravalingWithYou, Validators.required)
      })
      this.dependentArr.push(formgroup)
    })
  }
}
