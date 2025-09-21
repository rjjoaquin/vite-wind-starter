import HeroImage from "../assets/No-Image-Placeholder.svg";
import TextBlock from "../components/TextBlock";

const paragraphContent = `
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sed purus diam. Sed eu dignissim tellus. Sed vehicula sed arcu non luctus. Proin euismod turpis a nunc rhoncus maximus. Sed suscipit egestas est, et aliquam sapien tincidunt in. Quisque iaculis pretium ex, at tempor diam euismod a. Suspendisse sollicitudin malesuada orci, luctus tempus nibh scelerisque at. Fusce vel sem fringilla, faucibus enim in, gravida erat. Mauris ac erat diam. Donec rutrum eleifend bibendum. Vestibulum sollicitudin mi massa, ut lacinia est vehicula id.
\n
Maecenas malesuada, tortor at laoreet congue, neque neque placerat urna, a mattis lectus justo quis metus. Proin lobortis feugiat feugiat. Suspendisse vel nibh nec mauris mollis sollicitudin eget at nulla. Mauris massa tellus, ornare at ullamcorper in, hendrerit a justo. Vestibulum efficitur quam purus, vel pharetra nunc sollicitudin vitae. Donec justo leo, vulputate ut ante non, posuere vestibulum arcu. Ut maximus est ac aliquet convallis. Vestibulum iaculis neque ex, et suscipit nisi blandit sed. Duis ac leo nec nisl hendrerit pulvinar. Vivamus vulputate pellentesque orci ut molestie. Vivamus est mauris, iaculis feugiat libero elementum, commodo vestibulum justo.
\n
Proin non nibh et magna tristique tempus sit amet nec lorem. Sed iaculis tellus suscipit ex euismod suscipit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Mauris sodales dignissim eros quis tempus. Aenean dictum volutpat elit, sed eleifend est scelerisque eget. Aenean feugiat nisi id sagittis condimentum. Fusce leo libero, congue imperdiet neque sit amet, dictum accumsan lorem. Quisque lacinia congue diam id faucibus. Nulla vehicula dapibus nibh, quis rutrum eros rutrum ac. Integer porta ante vitae mauris condimentum condimentum. Morbi varius dui nunc. In maximus volutpat ligula quis accumsan. Mauris aliquet ante ut sapien dapibus interdum.
\n
Nunc facilisis at ante tincidunt vestibulum. Maecenas in augue quis eros aliquam bibendum. Vestibulum tincidunt dictum eros in condimentum. Pellentesque consequat euismod sapien ut interdum. Nunc pretium finibus diam, ac congue urna viverra vel. Curabitur sollicitudin lectus vel nulla convallis scelerisque. Etiam nisl augue, venenatis eget cursus non, mollis a ex. Interdum et malesuada fames ac ante ipsum primis in faucibus. Morbi pharetra neque vel nunc suscipit, a tempor leo ullamcorper. Pellentesque volutpat, quam at ultricies posuere, neque enim tincidunt nisi, ut fermentum felis risus sit amet odio. Donec mollis urna ex, non pretium arcu tincidunt ut. Aliquam in ipsum auctor, viverra velit et, elementum libero. Maecenas tempor enim tempor leo placerat vulputate.
\n
Aliquam vel lectus a tortor vulputate hendrerit. Maecenas sit amet cursus neque, et eleifend magna. Sed aliquam tincidunt nisi, eget condimentum libero tincidunt non. Etiam scelerisque ultrices sapien, vel auctor mauris lobortis at. Vestibulum at quam nec neque euismod gravida. Maecenas consequat placerat nulla. Donec tincidunt nulla arcu, eget egestas leo commodo ut. Mauris ut enim ultrices, lobortis ex vel, tincidunt lacus. Nulla nec tincidunt risus, ut luctus dolor. Vestibulum et risus augue. Donec sed est nisl.
`;

const Home = () => {
  return (
    <div className="bg-slate-100">
      <div data-section="Hero Image" className="w-full relative">
        <div className="bg-[#eeeeeeff] w-full h-[50vh]">
          <img
            className="w-full h-full"
            src={HeroImage}
            width="2000"
            height="2000"
            alt="Hero Image"
          />
        </div>
      </div>
      <div data-section="Paragraph" className="px-6 py-2">
        {paragraphContent.split("\n").map((paragraph, index) => {
          return (
            <TextBlock
              key={"paragraph-" + index}
              className="mb-2"
              content={paragraph}
            />
          );
        })}
        <TextBlock content={paragraphContent} />
      </div>
    </div>
  );
};

export default Home;
