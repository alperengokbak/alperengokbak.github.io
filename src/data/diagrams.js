/* Drawn on a 400 x 226 canvas. `step` is the moment a node lights up as the flow reaches it. */
export const diagrams = {
  aws: {
    zones: [{ label: "VPC", x: 98, y: 30, w: 206, h: 160 }],
    nodes: [
      { id: "ci", label: "GitHub Actions", icon: "pipeline", x: 48, y: 58, step: 0 },
      { id: "tf", label: "Terraform", icon: "terraform", x: 48, y: 150, step: 1 },
      { id: "alb", label: "ALB", icon: "balancer", x: 136, y: 104, step: 2 },
      { id: "ec2", label: "EC2", icon: "server", x: 201, y: 104, step: 3 },
      { id: "rds", label: "RDS", icon: "database", x: 266, y: 104, step: 4 },
      { id: "s3", label: "S3", icon: "bucket", x: 352, y: 58, step: 4 },
      { id: "iam", label: "IAM", icon: "shield", x: 352, y: 150 },
    ],
    edges: [
      { d: "M48 94V129" },
      { d: "M69 150C98 150 88 104 115 104" },
      { d: "M157 104H180" },
      { d: "M222 104H245" },
      { d: "M201 83C201 50 270 58 331 58" },
      { d: "M331 150H304", rule: true },
    ],
  },
  azure: {
    zones: [
      { label: "VNet", x: 98, y: 22, w: 206, h: 182 },
      { label: "Subnet", x: 110, y: 48, w: 182, h: 144 },
    ],
    nodes: [
      { id: "ado", label: "Azure DevOps", icon: "pipeline", x: 48, y: 58, step: 0 },
      { id: "tf", label: "Terraform", icon: "terraform", x: 48, y: 150, step: 1 },
      { id: "aks", label: "AKS", icon: "cluster", x: 152, y: 122, step: 2 },
      { id: "n1", label: "Node", icon: "server", x: 250, y: 84, step: 3 },
      { id: "n2", label: "Node", icon: "server", x: 250, y: 147, step: 3 },
      { id: "st", label: "Storage", icon: "bucket", x: 352, y: 58, step: 4 },
      { id: "pol", label: "Policy", icon: "shield", x: 352, y: 150 },
    ],
    edges: [
      { d: "M48 94V129" },
      { d: "M69 150C98 150 100 122 131 122" },
      { d: "M173 122C205 122 200 84 229 84" },
      { d: "M173 122C205 122 200 147 229 147" },
      { d: "M271 84C305 84 300 58 331 58" },
      { d: "M331 150H304", rule: true },
    ],
  },
  kubernetes: {
    zones: [
      { label: "controlplane", x: 98, y: 26, w: 124, h: 120 },
      { label: "worker01", x: 258, y: 26, w: 124, h: 120 },
      { label: "Flannel pod network", x: 98, y: 172, w: 284, h: 28 },
    ],
    nodes: [
      { id: "adm", label: "kubeadm", icon: "pipeline", x: 48, y: 88, step: 0 },
      { id: "cp", label: "Control plane", icon: "cluster", x: 160, y: 84, step: 1 },
      { id: "wk", label: "containerd", icon: "box", x: 320, y: 84, step: 2 },
    ],
    edges: [
      { d: "M69 88H139" },
      { d: "M181 84H299" },
      { d: "M160 122V172" },
      { d: "M320 122V172" },
    ],
  },
};
