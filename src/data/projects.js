import BookingHotelSs from "../assets/BookingHotelSs.webp";
import PrescriptionManagement from "../assets/PrescriptionManagement.webp";
import SwaggerUi from "../assets/Swagger_ui.webp";
import twitterFrontend from "../assets/twitter_frontend.webp";
import kubernetesImg from "../assets/kubernetes.webp";
import notchpadImg from "../assets/project-videos/notchpad-poster.webp";
import notchpadVideo from "../assets/project-videos/notchpad.mp4";
import terraformAwsCover from "../assets/project-covers/terraform-aws.svg";
import azureDevOpsTerraformCover from "../assets/project-covers/azure-devops-terraform.svg";

export const projectCategories = ["FullStack", "Cloud", "DevOps", "Apps"];

export const projects = [
  {
    title: "Notchpad",
    timeframe: "Swift · macOS",
    imgSrc: notchpadImg,
    previewVideo: notchpadVideo,
    featured: true,
    description:
      "A macOS app that turns the MacBook notch into a small panel with the song that is playing, a shelf for files, your reminders, your next event and a focus timer.",
    badges: ["Swift", "macOS", "Homebrew"],
    link: "https://github.com/alperengokbak/notchpad",
    category: "Apps",
  },
  {
    title: "Automated Cloud Infrastructure with Terraform & AWS",
    timeframe: "11/2024 - 12/2024",
    imgSrc: terraformAwsCover,
    diagram: "aws",
    description:
      "Terraform blueprints that spin up VPC, ALB, EC2, RDS, and S3 with IAM guardrails, plus GitHub Actions lint/plan gates cutting release toil in half.",
    badges: ["Terraform", "AWS", "GitHub Actions"],
    category: "Cloud",
  },
  {
    title: "Azure DevOps Terraform Platform",
    timeframe: "06/2025 - 08/2025",
    imgSrc: azureDevOpsTerraformCover,
    diagram: "azure",
    description:
      "Azure DevOps pipelines provisioning VNets, subnets, AKS, VMs, and storage accounts with policy compliance, drift detection, and auto-approvals.",
    badges: ["Azure DevOps", "Terraform", "AKS"],
    category: "Cloud",
  },
  {
    title: "Multi-node Kubernetes Cluster",
    timeframe: "kubeadm lab",
    imgSrc: kubernetesImg,
    diagram: "kubernetes",
    description:
      "A Kubernetes cluster I built from scratch with kubeadm on Ubuntu VMs in Multipass, with a control-plane node, a worker node, containerd as the runtime and Flannel for pod networking.",
    badges: ["Kubernetes", "kubeadm", "containerd"],
    link: "https://alperengokbak.medium.com/creating-multi-node-kubernetes-cluster-by-using-kubeadm-tool-53af0faf27a4",
    linkLabel: "readWriteup",
    category: "DevOps",
  },
  {
    title: "Booking Hotel",
    timeframe: "React · Node · Mongo",
    imgSrc: BookingHotelSs,
    description:
      "Full-stack reservation experience with JWT auth, dynamic availability search, and Stripe-ready checkout. Currently demo-only due to DB plan limits.",
    badges: ["React", "Express", "MongoDB"],
    videoLink: "https://www.youtube.com/watch?v=SRnzqtjv-tE",
    link: "https://booking-hotel-sntf.onrender.com/",
    category: "FullStack",
  },
  {
    title: "Prescription Management",
    timeframe: "Next.js · Node",
    imgSrc: PrescriptionManagement,
    description:
      "Clinician dashboard for tracking prescriptions, refills, and approvals with audit logging. Demo video available while hosted DB is paused.",
    badges: ["Next.js", "Express", "PostgreSQL"],
    videoLink: "https://www.youtube.com/watch?v=ZMvQaYzIY6w",
    link: "https://prescription-frontend.onrender.com/",
    category: "FullStack",
  },
  {
    title: "Airline Management System",
    timeframe: "Node · Swagger",
    imgSrc: SwaggerUi,
    description:
      "RESTful API for bookings, cancellations, and fleet metadata secured with JWT. Includes full Swagger docs and Postman collections for onboarding teams fast.",
    badges: ["Node.js", "Express", "Swagger"],
    link: "https://github.com/alperengokbak/Airline-Management-System",
    category: "FullStack",
  },
  {
    title: "Twitter Clone",
    timeframe: "Internship Challenge",
    imgSrc: twitterFrontend,
    description:
      "Full-stack clone of Twitter: a React client mirroring timelines, likes, and composer flows, on an Express and PostgreSQL API handling auth, feed fan-out, and Prisma migrations.",
    badges: ["React", "Tailwind", "Express", "PostgreSQL", "Prisma"],
    link: "https://github.com/alperengokbak/TwitterFrontend",
    apiLink: "https://github.com/alperengokbak/TwitterBackend",
    category: "FullStack",
  },
];
