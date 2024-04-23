import { useContext } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import Navbar from '../components/Navbar';
// import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
// import app from '../firebase/firebase.config';

const SignUp = () => {
    const { createUser } = useContext(AuthContext);

    console.log(createUser)
    // const auth = getAuth(app);

    const handleSignUp = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);
        createUser(email, password)
            // .then((result) => {
            //     console.log(result.user);
            // })
            // .catch((error) => {
            //     console.error(error);
            // })
            .then((userCredential) => {
                const userInfo = userCredential.user;
                console.log(userInfo);
                // New User Created
                const createdAt = userInfo?.metadata?.creationTime;
                const user = { email, createdAt: createdAt };
                fetch('http://localhost:5000/user', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(user)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.insertedId) {
                            console.log('User Added In the database')
                        }
                    })
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;

                console.log(errorCode, errorMessage)
            });
    }
    return (
        <div>
            <Navbar />
            <h2>Please Sign Up</h2>
            <div className="hero min-h-screen bg-base-200">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold">Sign Up now!</h1>

                    </div>
                    <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                        <form onSubmit={handleSignUp} className="card-body">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input type="email" name='email' placeholder="email" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input type="password" placeholder="password" name='password' className="input input-bordered" required />
                                <label className="label">
                                    <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                                </label>
                            </div>
                            <div className="form-control mt-6">
                                <button className="btn btn-primary">Sing up</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;