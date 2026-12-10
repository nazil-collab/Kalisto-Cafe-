import Layout from '../components/layout/Layout'
import AboutSection from '../components/sections/About'
import CTA from '../components/sections/CTA'

export default function About() {
  return (
    <Layout intro={false}>
      <div className="page-top" />
      <AboutSection />
      <CTA />
    </Layout>
  )
}
