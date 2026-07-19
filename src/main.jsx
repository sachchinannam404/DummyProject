import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  ConfigProvider,
  DatePicker,
  Descriptions,
  Divider,
  Flex,
  Form,
  Input,
  Layout,
  Menu,
  Modal,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Steps,
  Table,
  Tabs,
  Tag,
  Timeline,
  Typography,
  theme,
} from 'antd';
import {
  AlertOutlined,
  ApartmentOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  DashboardOutlined,
  FlagOutlined,
  FundProjectionScreenOutlined,
  LinkOutlined,
  PlusOutlined,
  ProjectOutlined,
  TeamOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import 'antd/dist/reset.css';
import './styles.css';

const { Header, Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;

const programs = [
  {
    key: 'digital',
    name: 'Digital Transformation',
    sponsor: 'Avery Stone',
    budget: '$4.2M',
    health: 'On Track',
    status: 'Execution',
    progress: 68,
    projects: 7,
    risks: 4,
  },
  {
    key: 'cloud',
    name: 'Cloud Modernization',
    sponsor: 'Mina Patel',
    budget: '$2.8M',
    health: 'At Risk',
    status: 'Planning',
    progress: 42,
    projects: 5,
    risks: 7,
  },
  {
    key: 'customer',
    name: 'Customer 360',
    sponsor: 'Jordan Lee',
    budget: '$1.6M',
    health: 'Needs Attention',
    status: 'Execution',
    progress: 55,
    projects: 4,
    risks: 3,
  },
];

const projects = [
  {
    key: 'p1',
    project: 'Portfolio Intake Portal',
    program: 'Digital Transformation',
    owner: 'Nora Quinn',
    status: 'In Progress',
    priority: 'High',
    progress: 74,
    start: '2026-04-01',
    finish: '2026-09-15',
  },
  {
    key: 'p2',
    project: 'Data Lake Migration',
    program: 'Cloud Modernization',
    owner: 'Leo Chen',
    status: 'At Risk',
    priority: 'Critical',
    progress: 39,
    start: '2026-05-10',
    finish: '2026-11-30',
  },
  {
    key: 'p3',
    project: 'CRM Consolidation',
    program: 'Customer 360',
    owner: 'Sam Rivera',
    status: 'Blocked',
    priority: 'High',
    progress: 51,
    start: '2026-03-18',
    finish: '2026-10-21',
  },
  {
    key: 'p4',
    project: 'API Platform',
    program: 'Digital Transformation',
    owner: 'Ivy Brooks',
    status: 'In Progress',
    priority: 'Medium',
    progress: 63,
    start: '2026-06-01',
    finish: '2026-12-12',
  },
];

const tasks = [
  { key: 't1', task: 'Finalize business case', project: 'Portfolio Intake Portal', assignee: 'Ava', due: 'Jul 24', state: 'Done' },
  { key: 't2', task: 'Complete data mapping', project: 'Data Lake Migration', assignee: 'Ethan', due: 'Jul 30', state: 'In Progress' },
  { key: 't3', task: 'Resolve vendor contract blocker', project: 'CRM Consolidation', assignee: 'Mia', due: 'Aug 05', state: 'Blocked' },
  { key: 't4', task: 'Publish API standards', project: 'API Platform', assignee: 'Noah', due: 'Aug 12', state: 'In Progress' },
];

const risks = [
  { key: 'r1', risk: 'Legacy data quality defects', impact: 'High', likelihood: 'Medium', owner: 'Leo Chen', mitigation: 'Data profiling sprint added' },
  { key: 'r2', risk: 'Security review capacity', impact: 'Medium', likelihood: 'High', owner: 'Ivy Brooks', mitigation: 'Reserve architecture office hours' },
  { key: 'r3', risk: 'Vendor contract renewal delay', impact: 'High', likelihood: 'High', owner: 'Sam Rivera', mitigation: 'Escalated to procurement council' },
];

const dependencies = [
  { key: 'd1', dependency: 'Identity provider upgrade', from: 'API Platform', to: 'Portfolio Intake Portal', date: 'Aug 18', status: 'Committed' },
  { key: 'd2', dependency: 'Customer master schema', from: 'CRM Consolidation', to: 'Data Lake Migration', date: 'Sep 02', status: 'At Risk' },
  { key: 'd3', dependency: 'Security exception approval', from: 'Data Lake Migration', to: 'Cloud Modernization', date: 'Jul 29', status: 'Pending' },
];

const resources = [
  { key: 'u1', name: 'Ava Martin', role: 'Business Analyst', allocation: 85, project: 'Portfolio Intake Portal', availability: 'Balanced' },
  { key: 'u2', name: 'Ethan Shah', role: 'Data Engineer', allocation: 110, project: 'Data Lake Migration', availability: 'Overallocated' },
  { key: 'u3', name: 'Mia Gomez', role: 'Vendor Manager', allocation: 75, project: 'CRM Consolidation', availability: 'Available' },
  { key: 'u4', name: 'Noah Wilson', role: 'Solution Architect', allocation: 95, project: 'API Platform', availability: 'Balanced' },
];

const statusColor = {
  'On Track': 'green',
  'At Risk': 'orange',
  'Needs Attention': 'gold',
  'In Progress': 'blue',
  Blocked: 'red',
  Done: 'green',
  Pending: 'purple',
  Committed: 'cyan',
  Critical: 'red',
  High: 'orange',
  Medium: 'blue',
};

function TagValue({ value }) {
  return <Tag color={statusColor[value] || 'default'}>{value}</Tag>;
}

function App() {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const projectColumns = [
    { title: 'Project', dataIndex: 'project', render: (text) => <Text strong>{text}</Text> },
    { title: 'Program', dataIndex: 'program' },
    { title: 'Owner', dataIndex: 'owner' },
    { title: 'Status', dataIndex: 'status', render: (value) => <TagValue value={value} /> },
    { title: 'Priority', dataIndex: 'priority', render: (value) => <TagValue value={value} /> },
    { title: 'Progress', dataIndex: 'progress', render: (value) => <Progress percent={value} size="small" /> },
    { title: 'Finish', dataIndex: 'finish' },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: { colorPrimary: '#2557d6', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif' },
      }}
    >
      <Layout className="app-shell">
        <Sider width={260} className="sidebar">
          <div className="brand"><FundProjectionScreenOutlined /><span>PMO Command Center</span></div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['dashboard']}
            items={[
              { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
              { key: 'programs', icon: <ApartmentOutlined />, label: 'Programs' },
              { key: 'projects', icon: <ProjectOutlined />, label: 'Projects' },
              { key: 'tasks', icon: <UnorderedListOutlined />, label: 'Tasks' },
              { key: 'milestones', icon: <FlagOutlined />, label: 'Milestones' },
              { key: 'risks', icon: <AlertOutlined />, label: 'Risks' },
              { key: 'resources', icon: <TeamOutlined />, label: 'Resources' },
            ]}
          />
        </Sider>
        <Layout>
          <Header className="topbar">
            <div>
              <Text type="secondary">Enterprise Portfolio</Text>
              <Title level={3}>PMO Tracking Application</Title>
            </div>
            <Space>
              <DatePicker.RangePicker />
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>New Initiative</Button>
            </Space>
          </Header>
          <Content className="content">
            <Alert
              type="info"
              showIcon
              message="Portfolio control tower"
              description="Track programs, projects, tasks, milestones, risks, dependencies, and resource mapping from a single Ant Design workspace."
            />

            <Row gutter={[20, 20]} className="stats-row">
              <Col xs={24} md={6}><Card><Statistic title="Active Programs" value={3} prefix={<ApartmentOutlined />} /></Card></Col>
              <Col xs={24} md={6}><Card><Statistic title="Projects" value={16} prefix={<ProjectOutlined />} /></Card></Col>
              <Col xs={24} md={6}><Card><Statistic title="Open Risks" value={14} valueStyle={{ color: '#cf1322' }} prefix={<AlertOutlined />} /></Card></Col>
              <Col xs={24} md={6}><Card><Statistic title="Milestones Due" value={9} prefix={<CalendarOutlined />} /></Card></Col>
            </Row>

            <Row gutter={[20, 20]}>
              {programs.map((program) => (
                <Col xs={24} lg={8} key={program.key}>
                  <Card className="program-card" title={program.name} extra={<TagValue value={program.health} />}>
                    <Descriptions column={1} size="small" items={[
                      { key: 'sponsor', label: 'Sponsor', children: program.sponsor },
                      { key: 'budget', label: 'Budget', children: program.budget },
                      { key: 'stage', label: 'Stage', children: program.status },
                    ]} />
                    <Progress percent={program.progress} status={program.health === 'At Risk' ? 'exception' : 'active'} />
                    <Flex justify="space-between"><Text>{program.projects} projects</Text><Text>{program.risks} risks</Text></Flex>
                  </Card>
                </Col>
              ))}
            </Row>

            <Tabs
              className="workspace-tabs"
              items={[
                {
                  key: 'projects',
                  label: 'Projects',
                  children: <Table columns={projectColumns} dataSource={projects} pagination={false} />,
                },
                {
                  key: 'tasks',
                  label: 'Tasks',
                  children: <Table dataSource={tasks} pagination={false} columns={[
                    { title: 'Task', dataIndex: 'task' }, { title: 'Project', dataIndex: 'project' }, { title: 'Assignee', dataIndex: 'assignee' },
                    { title: 'Due', dataIndex: 'due' }, { title: 'State', dataIndex: 'state', render: (value) => <TagValue value={value} /> },
                  ]} />,
                },
                {
                  key: 'milestones',
                  label: 'Milestones',
                  children: <Card><Steps current={1} items={[
                    { title: 'Intake approved', description: 'Completed', icon: <CheckCircleOutlined /> },
                    { title: 'Design sign-off', description: 'Jul 28' },
                    { title: 'Pilot launch', description: 'Sep 15' },
                    { title: 'Enterprise rollout', description: 'Nov 30' },
                  ]} /></Card>,
                },
                {
                  key: 'risks',
                  label: 'Risks',
                  children: <Table dataSource={risks} pagination={false} columns={[
                    { title: 'Risk', dataIndex: 'risk' }, { title: 'Impact', dataIndex: 'impact', render: (value) => <TagValue value={value} /> },
                    { title: 'Likelihood', dataIndex: 'likelihood', render: (value) => <TagValue value={value} /> }, { title: 'Owner', dataIndex: 'owner' }, { title: 'Mitigation', dataIndex: 'mitigation' },
                  ]} />,
                },
                {
                  key: 'dependencies',
                  label: 'Dependencies',
                  children: <Table dataSource={dependencies} pagination={false} columns={[
                    { title: 'Dependency', dataIndex: 'dependency', render: (text) => <Space><LinkOutlined />{text}</Space> },
                    { title: 'From', dataIndex: 'from' }, { title: 'To', dataIndex: 'to' }, { title: 'Need By', dataIndex: 'date' }, { title: 'Status', dataIndex: 'status', render: (value) => <TagValue value={value} /> },
                  ]} />,
                },
                {
                  key: 'resources',
                  label: 'Resource Mapping',
                  children: <Row gutter={[16, 16]}>{resources.map((person) => (
                    <Col xs={24} md={12} xl={6} key={person.key}>
                      <Card>
                        <Space align="start"><Avatar>{person.name[0]}</Avatar><div><Text strong>{person.name}</Text><br /><Text type="secondary">{person.role}</Text></div></Space>
                        <Divider />
                        <Paragraph>{person.project}</Paragraph>
                        <Progress percent={person.allocation} status={person.allocation > 100 ? 'exception' : 'normal'} />
                        <Badge status={person.allocation > 100 ? 'error' : 'success'} text={person.availability} />
                      </Card>
                    </Col>
                  ))}</Row>,
                },
              ]}
            />

            <Card title="Upcoming governance timeline" className="timeline-card">
              <Timeline items={[
                { color: 'green', children: 'Jul 22 — Steering committee decision gate' },
                { color: 'blue', children: 'Jul 29 — Security exception dependency review' },
                { color: 'orange', children: 'Aug 05 — Vendor contract risk escalation' },
                { color: 'purple', children: 'Aug 18 — Identity provider upgrade handoff' },
              ]} />
            </Card>
          </Content>
        </Layout>
      </Layout>
      <Modal title="Create new initiative" open={isModalOpen} onOk={() => setIsModalOpen(false)} onCancel={() => setIsModalOpen(false)} okText="Save Draft">
        <Form form={form} layout="vertical">
          <Form.Item label="Initiative name"><Input placeholder="Enter program or project name" /></Form.Item>
          <Form.Item label="Type"><Select options={[{ value: 'program', label: 'Program' }, { value: 'project', label: 'Project' }, { value: 'milestone', label: 'Milestone' }]} /></Form.Item>
          <Form.Item label="Owner"><Input placeholder="PM or sponsor" /></Form.Item>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
