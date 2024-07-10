interface LinkFieldProps {
  label: string;
  component: React.ReactNode;
}

export const InfoField: React.FC<LinkFieldProps> = ({ label, component }) => (
  <div className="flex flex-col gap-2 w-full items-start">
    <span className="text-yellow-500 font-bold">{label}:</span>
    {component ?? 'No data'}
  </div>
);
