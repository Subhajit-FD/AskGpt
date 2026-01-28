
import LoginForm from "@/components/custom/LoginForm"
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

const Login = () => {
  return (
    <section className="flex justify-center items-center h-full">
        <Card className="w-fit">
            <CardHeader>
                <CardTitle className="text-2xl font-bold tracking-wide uppercase">askgpt</CardTitle>
                <CardDescription className="text-sm">Login to ask questions.</CardDescription>
            </CardHeader>
            <CardContent>
                <LoginForm />
            </CardContent>
            <CardFooter>
                <p>Don't have an account? <Link to="/register"><Button variant="outline">Register</Button></Link></p>
            </CardFooter>
        </Card>
    </section>
  )
}

export default Login