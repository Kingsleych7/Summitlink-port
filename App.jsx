import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { motion } from "framer-motion"; import { Github, Globe, Mail } from "lucide-react";

export default function Portfolio() { return ( <div className="min-h-screen bg-gray-950 text-white px-6 py-10"> {/* HERO */} <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12" > <h1 className="text-4xl font-bold">Tracey Paxton</h1> <p className="text-lg text-gray-300 mt-2"> SummitLink Dev • Backend & Fintech Developer </p> <p className="text-sm text-gray-400 mt-2"> Building fintech systems, USSD applications, and scalable APIs for Africa </p>

<div className="flex justify-center gap-4 mt-6">
      <Button className="flex gap-2">
        <Github size={16} /> GitHub
      </Button>
      <Button className="flex gap-2">
        <Globe size={16} /> Projects
      </Button>
      <Button className="flex gap-2">
        <Mail size={16} /> Contact
      </Button>
    </div>
  </motion.div>

  {/* ABOUT */}
  <Card className="bg-gray-900 mb-6">
    <CardContent className="p-6">
      <h2 className="text-xl font-semibold mb-2">About Me</h2>
      <p className="text-gray-300">
        I am a backend developer focused on fintech systems, USSD banking solutions,
        and scalable APIs. I enjoy building systems that improve financial access
        across Africa and learning cybersecurity and DevOps.
      </p>
    </CardContent>
  </Card>

  {/* TECH STACK */}
  <Card className="bg-gray-900 mb-6">
    <CardContent className="p-6">
      <h2 className="text-xl font-semibold mb-2">Tech Stack</h2>
      <p className="text-gray-300">
        JavaScript (Node.js), Express.js, MongoDB, REST APIs, Git/GitHub,
        Render, Termux, Python (learning)
      </p>
    </CardContent>
  </Card>

  {/* PROJECTS */}
  <Card className="bg-gray-900 mb-6">
    <CardContent className="p-6">
      <h2 className="text-xl font-semibold mb-4">Projects</h2>

      <div className="space-y-4">
        <div className="p-4 bg-gray-800 rounded-xl">
          <h3 className="font-semibold">USSD Fintech System</h3>
          <p className="text-sm text-gray-400">
            Mobile banking system with PIN auth, wallet system, and USSD flow.
          </p>
        </div>

        <div className="p-4 bg-gray-800 rounded-xl">
          <h3 className="font-semibold">Backend API Services</h3>
          <p className="text-sm text-gray-400">
            REST APIs for fintech applications and scalable backend systems.
          </p>
        </div>
      </div>
    </CardContent>
  </Card>

  {/* GOALS */}
  <Card className="bg-gray-900 mb-6">
    <CardContent className="p-6">
      <h2 className="text-xl font-semibold mb-2">Current Goals</h2>
      <ul className="text-gray-300 list-disc ml-6">
        <li>Deploy full fintech system to production</li>
        <li>Integrate USSD with telecom APIs</li>
        <li>Build a fintech MVP startup</li>
        <li>Improve cybersecurity skills</li>
      </ul>
    </CardContent>
  </Card>

  {/* FOOTER */}
  <div className="text-center text-gray-500 text-sm mt-10">
    © {new Date().getFullYear()} SummitLink Dev. Built with passion.
  </div>
</div>

); }
