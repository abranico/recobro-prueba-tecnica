interface Props {
  title: string;
  description: string;
}

const PageHeader = ({ title, description }: Props) => {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-semibold  text-gray-800">{title}</h1>
      <p className="text-gray-600">{description}</p>
    </header>
  );
};

export default PageHeader;
