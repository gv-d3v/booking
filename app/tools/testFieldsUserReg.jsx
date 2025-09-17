import { validateEmail } from "./validateEmail";
import { validatePassword } from "./validatePassword";

export default function TestFieldsUserReg(username, email, password, confirmPassword, setError) {
  
  if (!username && !email && !password && !confirmPassword) {
    setError("All fields are necessary");
    return;
  }
  if (!username) {
    setError("Please fill out full name field");
    return;
  }

  if (!email) {
    setError("Please fill out email field");
    return;
  }

  if (email && validateEmail(email) === false) {
    setError("Please enter correct email adress");
    return;
  }

  if (!password) {
    setError("Please fill out password field");
    return;
  }

  if (password && validatePassword(password) === false) {
    setError("The password must be more than 8 characters, at least 1 lower case, 1 upper case, 1 numeric character, and one special character.");
    return;
  }

  if (username && email && password && !confirmPassword) {
    setError("Please confirm password");
    return;
  }

  if (password !== confirmPassword) {
    setError("Password does not match");
    return;
  }


  return true;
}
