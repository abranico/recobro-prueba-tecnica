interface Props {
  size: number;
}

const ProjectSkeleton = ({ size }: Props) => {
  return (
    <>
      {Array.from({ length: size }).map((_, i) => (
        <li
          key={i}
          className="block bg-white p-4 rounded-xl shadow animate-pulse"
        >
          <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 w-1/4 bg-gray-200 rounded"></div>
        </li>
      ))}
    </>
  );
};

export default ProjectSkeleton;
