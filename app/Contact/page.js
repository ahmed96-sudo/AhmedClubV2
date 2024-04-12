import '../globals.css'
import Formcontact from '../_components/Formcontact'
import Joinnow from '../_components/Joinnow'
const Contact = () => {
    return (
        <section>
            <div className="h-[650px]"><Formcontact /></div>
            <div className='h-[500px]'><Joinnow /></div>
            <hr className='border-[#999]'/>
        </section>
     );
}

export default Contact;
