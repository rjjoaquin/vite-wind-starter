const TextBlock = ({ content = "", ...props }) => {
  return <p {...props}>{content}</p>;
};
export default TextBlock;
