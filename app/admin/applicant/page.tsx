import ManageApplicantPage from "@/containers/ManageApplicantPage";
import { AuthComponent } from "@/contexts/AuthContext";

export default function Home() {
    return (
        <AuthComponent needAuth>
            <ManageApplicantPage />
        </AuthComponent>
    );
}
