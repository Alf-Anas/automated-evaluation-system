import ManageTaskPage from "@/containers/ManageTaskPage";
import { AuthComponent } from "@/contexts/AuthContext";

export default function Home() {
    return (
        <AuthComponent needAuth>
            <ManageTaskPage />
        </AuthComponent>
    );
}
