interface Props {
    subtitle: string;
    title: string;
    description: string;
}

const SectionHeader: React.FC<Props> = ({ subtitle, title, description }) => {
    return (
        <div className="section-header">
            <span>{subtitle}</span>
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    );
};

export default SectionHeader;