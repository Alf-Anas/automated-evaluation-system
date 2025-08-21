import LoginPage from "@/containers/LoginPage";
import { AuthComponent } from "@/contexts/AuthContext";

export default function Home() {
    return (
        <AuthComponent hideOnAuth>
            <LoginPage />
        </AuthComponent>
    );
}
