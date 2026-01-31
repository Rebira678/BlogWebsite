
export const metadata = {
    title: "About Us - VillageVoice",
    description: "Learn about the team behind VillageVoice and our mission to keep the community informed.",
};

export default function About() {
    return (
        <div className="bg-white px-6 py-24 sm:py-32 lg:px-8 dark:bg-gray-950">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-gray-50">About VillageVoice</h2>
                <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                    We are a dedicated group of locals passionate about transparency, community events, and keeping our village connected.
                </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl lg:max-w-4xl">
                <div className="prose dark:prose-invert mx-auto">
                    <h3>Our Mission</h3>
                    <p>
                        VillageVoice was founded with a simple goal: to provide a centralized hub for all things related to our village. From council meeting minutes to the schedule of the annual summer fair, we believe that an informed community is a strong community.
                    </p>
                    <h3>What We Cover</h3>
                    <ul>
                        <li><strong>Politics:</strong> Unbiased reporting on village council decisions and elections.</li>
                        <li><strong>Village News:</strong> Updates on infrastructure, schools, and public services.</li>
                        <li><strong>Local Events:</strong> A calendar of everything happening in town, from bake sales to concerts.</li>
                    </ul>
                    <h3>Join the Conversation</h3>
                    <p>
                        We believe in the power of dialogue. That's why every post on our site allows for community comments (coming soon). We want to hear from you!
                    </p>
                </div>
            </div>
        </div>
    );
}
