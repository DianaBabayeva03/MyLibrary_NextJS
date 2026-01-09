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
          <h1>Yeni hesab yarat</h1>
          <p className="description">Kitab kolleksiyanızı idarə etməyə başlayın.</p>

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
                  "http://localhost:5000/readora/users/signup",
                  payload,
                  { withCredentials: true }
                );

                console.log("Signup success:", data);

                router.push("/auth/signin"); // qeydiyyatdan sonra login page
                resetForm();
              } catch (error) {
                console.log("Signup error:", error.response?.data || error.message);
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
                    placeholder="Şifrə"
                  />
                  <ErrorMessage name="password" component="p" />
                </div>

                <div className={styles.formDiv}>
                  <Field
                    className={styles.field}
                    type="password"
                    name="confirmPassword"
                    placeholder="Şifrəni təsdiqləyin"
                  />
                  <ErrorMessage name="confirmPassword" component="p" />
                </div>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  Qeydiyyatdan keç
                </button>

                <p className={styles.bottomText}>
                  Hesabınız var?{" "}
                  <a href="#" onClick={() => router.push("/auth/signin")}>
                    Daxil ol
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
