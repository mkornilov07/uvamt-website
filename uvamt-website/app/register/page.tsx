"use client";

import { motion } from "framer-motion";
import { event } from "@/data/event";
import { preRegistration } from "@/data/registration";

export default function RegisterPage() {
    return (
        <>
            {/* Banner */}
            <div
                id="page-banner"
                className="relative w-full h-80 h-[calc(100vh-80px)] bg-fixed bg-center bg-cover"
                style={{ backgroundImage: "url('/register/uva.jpg')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/20 flex flex-col justify-center items-center text-center px-4">
                    <motion.h1
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        {event.name}
                    </motion.h1>
                    <motion.p
                        className="relative inline-block overflow-hidden text-lg md:text-xl font-semibold tracking-wide text-white mt-2"
                        initial={{clipPath: "inset(0 100% 0 0)"}}
                        whileInView={{clipPath: "inset(0 0% 0 0)"}}
                        transition={{duration: 1, ease: "easeInOut", delay: 0.2}}
                        viewport={{once: true}}
                    >
                        {event.date}
                    </motion.p>
                </div>
            </div>

            {/* Narrow colored bar for seamless header transition */}
            <div
                className="w-full h-[32px]"
                style={{backgroundColor: "oklch(.623 .214 259.815)"}}
            />

            {/* About Section (blue bar like homepage) */}
            <motion.section
                id="about"
                className="w-full"
                style={{ backgroundColor: "oklch(.673 .214 259.815)" }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.2 } },
                }}
            >
                <div className="text-center max-w-4xl mx-auto py-12 px-4">
                    <motion.h2
                        className="text-3xl font-semibold mb-4 text-white"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.6 }}
                    >
                        About this year&apos;s UVAMT
                    </motion.h2>
                    <motion.p
                        className="text-gray-200 leading-relaxed"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.6 }}
                    >
                        The University of Virginia Math Tournament (UVAMT) will be
                        held on {event.date} on UVA’s historic grounds.
                        Students from across the
                        region will compete in team and individual rounds to solve challenging
                        problems, collaborate with peers, and showcase their mathematical
                        talents.
                    </motion.p>
                </div>
            </motion.section>

            {/* Page Content */}
            <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
                {/* Register Section */}
                <motion.section
                    id="register"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <div className="bg-white shadow-lg rounded-lg p-8">
                        <h2 className="text-3xl font-semibold mb-4 text-gray-900">
                            {preRegistration.title}
                        </h2>
                        <p className="text-gray-700 mb-6">{preRegistration.description}</p>
                        <a
                            href={preRegistration.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-7 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition inline-block"
                        >
                            {preRegistration.buttonLabel}
                        </a>
                    </div>
                </motion.section>

                {/* Schedule Section */}
                <motion.section
                    id="schedule"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <div className="relative bg-blue-50 rounded-lg overflow-hidden">
                        {/* Accent bar */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                        <div className="p-8 pt-6">
                            <h2 className="text-3xl font-semibold mb-6 text-gray-900">
                                2027 Schedule
                            </h2>
                            <div className="bg-white shadow rounded px-6 py-4 text-gray-800">
                                The 2027 schedule is to be announced.
                            </div>
                        </div>
                    </div>
                </motion.section>

            </div>
        </>
    );
}
