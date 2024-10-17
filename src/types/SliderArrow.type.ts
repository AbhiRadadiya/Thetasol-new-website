interface ArrowProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  isButtonDisabled?: boolean;
  setIsButtonDisabled?: (value: boolean) => void;
}
