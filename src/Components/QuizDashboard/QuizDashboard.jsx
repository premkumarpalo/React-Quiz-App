import Card from "./Card";

export default function QuizDashboard(){
    return(
        <>
        <h2 className="font-['Inria Sans'] mt-8 mb-8 ml-10 text-3xl font-bold">Choose a topic to start your quiz</h2>
        <div className="ml-10 grid grid-cols-4 gap-y-10">
            <Card TopicKey="dbms" Logo="https://img.icons8.com/pin/100/database.png" content="db img" Sub="Database Management" Topic="Relational Model , Mysql , Joins , Normalization , etc"/>
            <Card TopicKey="os" Logo="https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-operating-system-computer-science-flaticons-lineal-color-flat-icons-2.png" content="os img" Sub="Operating System ( OS )" Topic="Types of os , Deadlock , ci/cd pipelines , memory allocation , etc"/>
            <Card TopicKey="dccn" Logo="https://img.icons8.com/nolan/64/networking-manager.png" content="dccn img" Sub="Computer Networking" Topic="OSI Layers , TCP , IP , Subnets , Host networks , LAN , WAN , etc"/>
            <Card TopicKey="sepm" Logo="https://img.icons8.com/nolan/64/engineering.png" content="sepm img" Sub="Software Engineering" Topic="Software Process Models , Waterfall Model , SRS , HLD , LLD , etc"/>
        </div>
        </>
    )
}