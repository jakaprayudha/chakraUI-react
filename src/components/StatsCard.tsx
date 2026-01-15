import {
  Box,
  Text,
  Heading,
  Stack
} from '@chakra-ui/react'

interface StatsCardProps {
  title: string
  value: string
  description?: string
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  description
}) => {
  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      p={5}
      boxShadow="sm"
      bg="white"
    >
      <Stack gap={2}>
        <Text fontSize="sm" color="gray.500">
          {title}
        </Text>

        <Heading size="lg">{value}</Heading>

        {description && (
          <Text fontSize="xs" color="gray.400">
            {description}
          </Text>
        )}
      </Stack>
    </Box>
  )
}

export default StatsCard
