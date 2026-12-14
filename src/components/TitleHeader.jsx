import SectionHeader from "./SectionHeader.jsx";

const TitleHeader = ({ title, sub, index = "00", accent, caption }) => {
  return (
    <SectionHeader
      index={index}
      sub={sub}
      title={title}
      accent={accent}
      caption={caption}
    />
  );
};

export default TitleHeader;
