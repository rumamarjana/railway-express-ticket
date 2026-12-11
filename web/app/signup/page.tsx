import Navbar from "@/components/navbar"
import SignupForm from "@/components/signup-form"

export const metadata = {
  title: "Create your account — Railway Express",
}

export default function SignupPage() {
  return (
    <>
      <Navbar />
      <SignupForm />
    </>
  )
}
