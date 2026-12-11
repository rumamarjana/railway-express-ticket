import Navbar from "@/components/navbar"
import SigninForm from "@/components/signin-form"

export const metadata = {
  title: "Sign in — Railway Express",
}

export default function SigninPage() {
  return (
    <>
      <Navbar />
      <SigninForm />
    </>
  )
}
