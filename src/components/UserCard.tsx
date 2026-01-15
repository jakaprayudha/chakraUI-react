import {
  Box,
  Heading,
  Text,
  Button,
  Badge,
  Stack,
  Avatar
} from '@chakra-ui/react'

const UserCard: React.FC = () => {
  return (
    <Box
      maxW="sm"
      borderWidth="1px"
      borderRadius="lg"
      p={6}
      boxShadow="lg"
      bg="white"
    >
      <Stack gap={4} align="center">
        <Avatar.Root size="xl">
          <Avatar.Image src="https://i.pravatar.cc/300" />
          <Avatar.Fallback name="Zack Developer" />
        </Avatar.Root>

        <Heading size="md">Zack Developer</Heading>

        <Badge colorScheme="green">Active</Badge>

        <Text fontSize="sm" textAlign="center" color="gray.600">
          Software Engineer yang fokus di Frontend dan UI Engineering.
        </Text>

        <Button colorScheme="blue" width="full">
          View Profile
        </Button>
      </Stack>
    </Box>
  )
}

export default UserCard
