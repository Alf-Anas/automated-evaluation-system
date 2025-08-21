import ReviewApplicantPage from "@/containers/ManageApplicantPage/Review";
import { AuthComponent } from "@/contexts/AuthContext";

export default function Home() {
    return (
        <AuthComponent needAuth>
            <ReviewApplicantPage />
        </AuthComponent>
    );
}
