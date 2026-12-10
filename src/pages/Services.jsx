import Layout from '../components/layout/Layout'
import ServicesSection from '../components/sections/Services'

// "Services" for a cafe is the menu: signature items and the full menu PDF.
export default function Services() {
  return (
    <Layout intro={false}>
      <div className="page-top" />
      <ServicesSection />
    </Layout>
  )
}
