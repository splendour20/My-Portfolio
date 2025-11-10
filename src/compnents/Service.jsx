
import CardProps1 from './CardProps1';
const Service = () => {
  return (
    <div id="service" className='flex items-center justify-center gap-10 py-16 px-4 max-w-6xl mx-auto flex-col md:flex-row'>
      <CardProps1 
     cardIcon=""
     h2="Development"
     p="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts." />
        <CardProps1 
        cardIcon=""
        h2="Design"
        p="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts." />
        <CardProps1 
        cardIcon=""
        h2="eCommerce"
        p="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts." />
    </div>
  );
};

export default Service;
