import { useState } from "react"
import { login } from "../../services/authServices"

export default function Login() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const handleLogin =  async(e)=> {

        e.preventDefault()

        try{

            let payload = {
                email: email,
                password: password
            }

            const res = await login(payload)

            console.log("Res: ", res)
        }catch(err){
            console.log(err)
        }
    }

    return(
        <>
        <div className="login-page login-admin">
      <main className="login-wrap">
  <div className="login-card">
    <a className="login-brand" href="../index.html">
      <i className="bi bi-compass" /> Safarnama
    </a>
    <h1 className="h4">Admin login</h1>
    <p className="text-muted small">
      Sign in to manage the travel management system.
    </p>
    <div className="alert alert-warning small" role="note">
      Frontend demonstration. This form does not authenticate anyone. Enter any
      valid-looking email and password to continue.
    </div>
    <form
      className="needs-validation row g-3"
      noValidate=""
      data-next="dashboard.html"
    >
      <div className="col-12">
        <label className="form-label" htmlFor="email">
          Email address{" "}
          <span className="req" aria-hidden="true">
            *
          </span>
        </label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          defaultValue=""
          placeholder="name@example.com"
          required=""
        />
        <div className="invalid-feedback">Enter a valid email address.</div>
      </div>
      <div className="col-12">
        <label className="form-label" htmlFor="password">
          Password{" "}
          <span className="req" aria-hidden="true">
            *
          </span>
        </label>
        <input
          type="password"
          className="form-control"
          id="password"
          name="password"
          defaultValue=""
          placeholder=""
          required=""
          minLength={8}
        />
        <div className="invalid-feedback">
          Password must be at least 8 characters.
        </div>
      </div>
      <div className="col-12">
        <button className="btn btn-primary w-100" type="submit">
          Sign in
        </button>
      </div>
    </form>
    <p className="small text-muted mt-3 mb-0">
      <a href="../staff/login.html">Staff login</a> |{" "}
      <a href="../index.html">Visit website</a>
    </p>
  </div>
</main>
</div>

    </>
    )
}


