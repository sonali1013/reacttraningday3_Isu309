import styled from 'styled-components';

const CardContainer = styled.div`
  padding: 20px;
  border-radius: 8px;
  font-weight: bold;
  color: white;
  background-color: ${(props) => {
    switch (props.type) {
      case 'success':
        return '#10b981';
      case 'error':
        return '#ef4444';
      case 'warning':
        return '#f59e0b';
      case 'info':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  }};
  text-align: center;
  margin: 10px 0;
`;

function StatusCard({ type = 'info', message = 'Status Message' }) {
  return (
    <CardContainer type={type}>
      {message}
    </CardContainer>
  );
}

export default StatusCard;
