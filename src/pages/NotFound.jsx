import Layout from '../components/layout/Layout'
import Button, { Arrow } from '../components/common/Button'

export default function NotFound() {
  return (
    <Layout intro={false}>
      <section className="band notfound">
        <h1 className="display">This table is empty</h1>
        <p>The page you were looking for isn't here, but the kitchen is open 24/7.</p>
        <Button href="./" icon={<Arrow />}>Back to home</Button>
      </section>
    </Layout>
  )
}
