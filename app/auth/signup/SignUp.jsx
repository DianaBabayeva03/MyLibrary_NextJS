"use client";

import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import styles from "./SignUp.module.scss";

export default function SignUp() {
  const router = useRouter();

  return (
    <div className={styles.signUp}>
      <div className={styles.signUpContainer}>
        <div className={styles.signUpForm}>
          <h1>Create a new account</h1>
          <p className="description">Start managing your book collection.</p>

          <Formik
            initialValues={{
              email: "",
              nickname: "",
              birthDate: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={Yup.object({
              email: Yup.string()
                .email("Email düzgün deyil")
                .required("Email vacibdir"),

              nickname: Yup.string()
                .min(3, "Minimum 3 simvol")
                .required("Nickname vacibdir"),

              birthDate: Yup.date()
                .required("Doğum tarixi vacibdir"),

              password: Yup.string()
                .min(6, "Şifrə minimum 6 simvol olmalıdır")
                .required("Şifrə vacibdir"),

              confirmPassword: Yup.string()
                .oneOf([Yup.ref("password")], "Şifrələr uyğun gəlmir")
                .required("Şifrəni təsdiqləyin"),
            })}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              try {
                const payload = {
                  name: values.nickname,
                  email: values.email,
                  password: values.password,
                  confirmPassword: values.confirmPassword,
                  birthday: values.birthDate, // YYYY-MM-DD formatı
                };

                const { data } = await axios.post(
                  `${process.env.NEXT_PUBLIC_API_URL}/readora/users/signup`,
                  payload,
                  { withCredentials: true }
                );

                console.log("Signup success:", data);

                router.push("/auth/signin"); // qeydiyyatdan sonra login page
                resetForm();
              } catch (error) {
                console.log("Signup error:", error.response?.data || error.message);
                //ALERT YERINE TOAST ELAVE ET!
                alert(error.response?.data?.message || "Qeydiyyat zamanı xəta baş verdi");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className={styles.registerForm}>
                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    type="email"
                    name="email"
                    placeholder="Email"
                  />
                  <ErrorMessage name="email" component="p" />
                </div>

                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    name="nickname"
                    placeholder="Nickname"
                  />
                  <ErrorMessage name="nickname" component="p" />
                </div>

                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    type="date"
                    name="birthDate"
                  />
                  <ErrorMessage name="birthDate" component="p" />
                </div>

                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    type="password"
                    name="password"
                    placeholder="Password"
                  />
                  <ErrorMessage name="password" component="p" />
                </div>

                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                  />
                  <ErrorMessage name="confirmPassword" component="p" />
                </div>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  Register
                </button>

                <p className={styles.bottomText}>
                  Do you have an account?{" "}
                  <a href="#" onClick={() => router.push("/auth/signin")}>
                    Login
                  </a>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}