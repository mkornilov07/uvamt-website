export interface TeamMember {
    name: string;
    role: string;
    imageSrc: string;
    imageClassName?: string;
    imageSizes?: string;
    imageQuality?: number;
}

const jacobPhoto = {
    imageSrc: "/team/jacob_ezieme.jpg",
    imageClassName: "scale-[5] origin-[60%_54%]",
    imageSizes: "2160px",
    imageQuality: 90,
};

export const teams: { year: number; members: TeamMember[] }[] = [
    {
        year: 2027,
        members: [
            { name: "Liam Baird", role: "Coordinator", imageSrc: "/team/liam_baird.jpg" },
            { name: "Mikhail Kornilov", role: "Coordinator", imageSrc: "/team/mikhail_kornilov.jpg" },
            { name: "Isaac Assink", role: "Coordinator", imageSrc: "/team/isaac_assink.jpg" },
            { name: "Tony Zhang", role: "Officer", imageSrc: "/team/tony_zhang.jpg" },
            { name: "Alex Smith", role: "Officer", imageSrc: "/team/alex_smith.png" },
            { name: "Eric Zeng", role: "Design Director", imageSrc: "/team/eric_zeng.jpg" },
            { name: "Jeffrey Yin", role: "Officer", imageSrc: "/team/jeffrey_yin.png" },
            { name: 'Jacob "Negationist" Ezieme', role: "Officer", ...jacobPhoto },
        ],
    },
    {
        year: 2026,
        members: [
            { name: "Vincent Trang", role: "Coordinator", imageSrc: "/team/vincent_trang.jpg" },
            { name: "Mikhail Kornilov", role: "Coordinator", imageSrc: "/team/mikhail_kornilov.jpg" },
            { name: "Utkarsh Goyal", role: "Coordinator", imageSrc: "/team/utkarsh_goyal.jpg" },
            { name: "Emma Ylagan", role: "Social Media Manager", imageSrc: "/team/emma_ylagan.jpg" },
            { name: "Isaac Assink", role: "Secretary", imageSrc: "/team/isaac_assink.jpg" },
            { name: "Liam Baird", role: "Outreach Manager", imageSrc: "/team/liam_baird.jpg" },
            { name: "Brendan Malaugh", role: "Web Developer", imageSrc: "/team/brendan_malaugh.jpg" },
            { name: "Eric Zeng", role: "Design Director", imageSrc: "/team/eric_zeng.jpg" },
            { name: 'Vrishak "Average Person" Vemuri', role: "Volunteer", imageSrc: "/team/average_person.png" },
            { name: "Thomas Kennedy", role: "Volunteer", imageSrc: "/team/thomas_kennedy.png" },
            { name: "Cathy Smolka", role: "Volunteer", imageSrc: "/team/cathy_smolka.jpg" },
            { name: "Alex Smith", role: "Volunteer", imageSrc: "/team/alex_smith.png" },
            { name: "Nate Bryerton", role: "Volunteer", imageSrc: "/team/nate_bryerton.jpg" },
            { name: "Vasilisa Sergienko", role: "Volunteer", imageSrc: "/team/vasilisa_sergienko.jpg" },
            { name: 'Jacob "Negationist" Ezieme', role: "Volunteer", ...jacobPhoto },
        ],
    },
    {
        year: 2025,
        members: [
            { name: "Mikhail Kornilov", role: "Coordinator", imageSrc: "/team/mikhail_kornilov.jpg" },
            { name: "Vincent Trang", role: "Coordinator", imageSrc: "/team/vincent_trang.jpg" },
            { name: "Utkarsh Goyal", role: "Coordinator", imageSrc: "/team/utkarsh_goyal.jpg" },
            { name: "Isaac Assink", role: "Volunteer", imageSrc: "/team/isaac_assink.jpg" },
            { name: "Nate Bryerton", role: "Volunteer", imageSrc: "/team/nate_bryerton.jpg" },
            { name: "Brendan Malaugh", role: "Volunteer", imageSrc: "/team/brendan_malaugh.jpg" },
        ],
    },
];
