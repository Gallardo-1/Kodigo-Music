import {useForm} from 'react-hook-form';
import * as yup from 'yup'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../repositories/firebase/config';

const shema = yup.object({
  email: yup.string().email("Please enter a correct format: email@email.com").required(),
  password: yup.string().required().min(8,"Please enter at least 8 characters")
  .matches(/[A-Z]/)
  .matches(/[a-z]/)
  .matches(/[0-9]/)
  .matches(/[!"#$%&*.,_:<>"]/),
  confirm_password: yup.string().oneOf([yup.ref('password')])
})

export const RegisterComponent = () => {
  const {register,handleSubmit} = useForm()
 

  const onSubmitForm = (data) => {
    console.log(data);

    createUserWithEmailAndPassword(auth, data.email, data.password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user);
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode);
      console.log(errorMessage);
    // ..
  });

  } 

  return (
    <div>Register

    <form onSubmit={handleSubmit(onSubmitForm)}>          
        <label className="form-label" >Email</label>
        <input type="text" className="form-control" name="input_email" {...register('email')}/>
        <label className="form-label">Password</label>
        <input type="text" className="form-control" name="input_password" {...register('password')}/>
        <label className="form-label">Confirm Password</label>
        <input type="text" className="form-control" name="input_password" {...register('confirm_password')}/>
        <button>Send</button>        
    </form>
    </div>

    
  )
}
