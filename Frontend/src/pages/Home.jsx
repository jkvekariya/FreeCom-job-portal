import Hero from "../components/Hero"
import Categories from "../components/Categories"
import FeaturedJobs from "../components/FeaturedJobs"
import CompaniesWork from "../components/CompaniesWork"
import Newsletter from "../components/Newsletter"

export default function Home() {
    return (
        <>
            <Hero />
            <Categories />
            <FeaturedJobs />
            <CompaniesWork />
            <Newsletter />
        </>
    )
}
