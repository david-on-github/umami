import { Column, Icon, Row, Text } from '@umami/react-zen';
import { useMessages } from '@/components/hooks';
import { File } from '@/components/icons';
import { Lightning } from '@/components/svg';

export function FunnelStepLabel({
  index,
  type,
  value,
  hostname,
}: {
  index: number;
  type: string;
  value: string;
  hostname?: string;
}) {
  const { t, labels } = useMessages();

  const label = (
    <Row alignItems="center" gap minWidth="0">
      <Text weight="bold" color="muted">
        {index + 1}
      </Text>
      <Icon>{type === 'path' ? <File /> : <Lightning />}</Icon>
      <Text truncate title={value}>
        {value}
      </Text>
    </Row>
  );

  if (!hostname) {
    return label;
  }

  // A step limited to one hostname says so, as in the compact funnel.
  return (
    <Column gap="1" minWidth="0">
      {label}
      <Text color="muted" truncate title={hostname}>
        {`${t(labels.hostname)}: ${hostname}`}
      </Text>
    </Column>
  );
}
