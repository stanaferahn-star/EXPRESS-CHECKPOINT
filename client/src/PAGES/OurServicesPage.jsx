import CardListings from "../COMPONENTS/CardListings"

const firstName = "Ian" // Can be commented in order to check if our logic applies 

const OurServicesPage = () => {
  return (
    <section className="bg-blue-50 px-4 py-6 ">
           <CardListings 
             isHome={true} 
             firstName={typeof firstName !== 'undefined' ? firstName : undefined} 
           />
        </section>
  )
}

export default OurServicesPage