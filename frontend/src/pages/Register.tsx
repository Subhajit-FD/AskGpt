import  RegisterForm from "@/components/custom/RegisterForm"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Link } from "react-router-dom"

const Register = () => {
  return (
    <section className="flex justify-center items-center h-full">
        <Card className="w-fit">
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-wide uppercase">askgpt</CardTitle>
                <CardDescription className="text-sm">Register to ask questions.</CardDescription>
            </CardHeader>
            <CardContent>
                <RegisterForm />
            </CardContent>
            <CardFooter>
                <p>Already have an account? <Link to="/login"><Button variant="outline">Login</Button></Link></p>
            </CardFooter>
        </Card>
    </section>
  )
}

export default Register