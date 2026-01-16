import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center p-8">
            <Card className="p-8">
                <h1 className="text-3xl font-bold mb-4">TaskFlow</h1>
                <p className="mb-4">Project setup complete!</p>
                <Button>Click me</Button>
            </Card>
        </div>
    )
}