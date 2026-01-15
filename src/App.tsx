import { SimpleGrid, Center } from '@chakra-ui/react'
import UserCard from './components/UserCard'
import StatsCard from './components/StatsCard'

const App: React.FC = () => {
  return (
    <Center minH="100vh" bg="gray.100" p={10}>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
        <UserCard />
        <StatsCard
          title="Total Users"
          value="1,240"
          description="+12% dari bulan lalu"
        />
      </SimpleGrid>
    </Center>
  )
}

export default App
