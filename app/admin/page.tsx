import AdminPage from "@/containers/AdminPage";
import { AuthComponent } from "@/contexts/AuthContext";

export default function Home() {
    return (
        <AuthComponent needAuth>
            <AdminPage />
        </AuthComponent>
    );
}
