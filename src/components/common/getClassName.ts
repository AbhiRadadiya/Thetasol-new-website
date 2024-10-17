const classMap: {
  [key: string]: {
    bg: { primary: string; secondary: string; hoverPrimary?: string };
    text: { primary: string; secondary: string };
  };
} = {
  clearChain: {
    bg: {
      primary: "bg-clearChain-primary",
      secondary: "bg-clearChain-secondary",
      hoverPrimary: "hover:bg-clearChain-primary",
    },
    text: {
      primary: "text-clearChain-primary",
      secondary: "text-clearChain-secondary",
    },
  },
  repairQuote: {
    bg: {
      primary: "bg-repairQuote-primary",
      secondary: "bg-repairQuote-secondary",
      hoverPrimary: "hover:bg-repairQuote-primary",
    },
    text: {
      primary: "text-repairQuote-primary",
      secondary: "text-repairQuote-secondary",
    },
  },
  vhBrother: {
    bg: {
      primary: "bg-vhBrother-primary",
      secondary: "bg-vhBrother-secondary",
      hoverPrimary: "hover:bg-vhBrother-primary",
    },
    text: {
      primary: "text-vhBrother-primary",
      secondary: "text-vhBrother-secondary",
    },
  },
  autoRent: {
    bg: {
      primary: "bg-autoRent-primary",
      secondary: "bg-autoRent-secondary",
      hoverPrimary: "hover:bg-autoRent-primary",
    },
    text: {
      primary: "text-autoRent-primary",
      secondary: "text-autoRent-secondary"
    },
  },
  publicNext: {
    bg: {
      primary: "bg-publicNext-primary",
      secondary: "bg-publicNext-secondary",
      hoverPrimary: "hover:bg-publicNext-primary",
    },
    text: {
      primary: "text-publicNext-primary",
      secondary: "text-publicNext-secondary",
    },
  },
  billSaathi: {
    bg: {
      primary: "bg-billSaathi-primary",
      secondary: "bg-billSaathi-secondary",
      hoverPrimary: "hover:bg-billSaathi-primary",
    },
    text: {
      primary: "text-billSaathi-primary",
      secondary: "text-billSaathi-secondary",
    },
  },
  default: {
    bg: {
      primary: "text-secondary",
      secondary: "text-black",
    },
    text: {
      primary: "text-secondary",
      secondary: "text-black",
    },
  },
};

const getClassNames = (configVariable: string) => {
  return classMap[configVariable] || classMap["default"];
};

export default getClassNames;
