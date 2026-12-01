export const componentGroups = [
  { id: "overview", label: "Overview", description: "All patterns", count: 49 },
  { id: "actions", label: "Actions", description: "Buttons & menus", count: 8 },
  { id: "forms", label: "Forms", description: "Inputs & controls", count: 12 },
  { id: "navigation", label: "Navigation", description: "Wayfinding", count: 7 },
  { id: "feedback", label: "Feedback", description: "Status & progress", count: 8 },
  { id: "data", label: "Data display", description: "Tables & content", count: 9 },
  { id: "surfaces", label: "Surfaces", description: "Focused surfaces", count: 5 },
];

export const componentCatalog = [
  ["Actions", "Button", "IconButton", "ButtonGroup", "Menu", "Dropdown", "Link", "FAB", "Toggle"],
  [
    "Forms",
    "Input",
    "Textarea",
    "Select",
    "Autocomplete",
    "Checkbox",
    "Radio",
    "Switch",
    "Slider",
    "Rating",
    "File upload",
    "Date picker",
    "Time picker",
  ],
  [
    "Navigation",
    "Tabs",
    "Breadcrumb",
    "Pagination",
    "Stepper",
    "Navbar",
    "Sidebar",
    "Bottom navigation",
  ],
  [
    "Feedback",
    "Alert",
    "Toast",
    "Progress",
    "Skeleton",
    "Spinner",
    "Badge",
    "Tooltip",
    "Empty state",
  ],
  [
    "Data display",
    "Table",
    "List",
    "Card",
    "Avatar",
    "Chip",
    "Accordion",
    "Divider",
    "Timeline",
    "Stat",
  ],
  ["Surfaces", "Dialog", "Popover", "Modal", "Drawer", "Toolbar"],
];

const documentedComponents = {
  Button: {
    description: "Triggers an action with clear hierarchy, states, and keyboard support.",
    import: 'import { Button } from "siddha-ui-react";',
    code: `<Button variant="primary" onClick={handleSubmit}>
  Create workspace
</Button>`,
    instructions: [
      "Choose one primary action per surface.",
      "Use the secondary variant for alternate actions.",
      "Explain destructive actions with explicit text; avoid icon-only uncertainty.",
    ],
  },
  IconButton: {
    description: "Provides a compact action with a required accessible name.",
    import: 'import { IconButton } from "siddha-ui-react";',
    code: `<IconButton label="Open settings" onClick={openSettings}>
  <SettingsIcon />
</IconButton>`,
    instructions: [
      "Always provide a descriptive label.",
      "Keep touch targets at least 36px wide.",
      "Use an icon that is familiar in the current context.",
    ],
  },
  ButtonGroup: {
    description: "Groups related single-choice actions into one connected control.",
    import: 'import { ButtonGroup } from "siddha-ui-react";',
    code: `<ButtonGroup
  label="View mode"
  value={view}
  onChange={setView}
  options={[
    { value: "list", label: "List" },
    { value: "grid", label: "Grid" },
  ]}
/>`,
    instructions: [
      "Use for a small, mutually exclusive set.",
      "Keep labels short and parallel.",
      "Store the selected value in parent state.",
    ],
  },
  Input: {
    description: "A labeled text field with helper and error messaging.",
    import: 'import { Input } from "siddha-ui-react";',
    code: `<Input
  label="Workspace name"
  value={name}
  onChange={(event) => setName(event.target.value)}
  helper="Visible to your whole team."
/>`,
    instructions: [
      "Label every input; do not rely on placeholders.",
      "Connect validation messages to the field state.",
      "Use autocomplete and input modes that match the value.",
    ],
  },
  Textarea: {
    description: "Collects longer, multiline text with an optional helper.",
    import: 'import { Textarea } from "siddha-ui-react";',
    code: `<Textarea
  label="Project brief"
  rows={4}
  value={brief}
  onChange={(event) => setBrief(event.target.value)}
/>`,
    instructions: [
      "Choose a useful initial height.",
      "Show a counter only when there is a practical limit.",
      "Allow vertical resizing without breaking the layout.",
    ],
  },
  Select: {
    description: "Uses the native select control for reliable keyboard and mobile behavior.",
    import: 'import { Select } from "siddha-ui-react";',
    code: `<Select label="Team role" value={role} onChange={handleRole}>
  <option>Designer</option>
  <option>Engineer</option>
</Select>`,
    instructions: [
      "Use for familiar, finite option sets.",
      "Prefer autocomplete for long option lists.",
      "Keep the selected value controlled by state.",
    ],
  },
  Checkbox: {
    description: "Captures independent true or false choices.",
    import: 'import { Checkbox } from "siddha-ui-react";',
    code: `<Checkbox
  label="Send weekly summary"
  checked={summary}
  onChange={(event) => setSummary(event.target.checked)}
/>`,
    instructions: [
      "Use checkboxes for independent choices.",
      "Preserve the native keyboard and screen-reader behavior.",
      "Use a fieldset and legend when checkboxes share a label.",
    ],
  },
  Radio: {
    description: "Lets a user select exactly one item from a related group.",
    import: 'import { Radio } from "siddha-ui-react";',
    code: `<Radio
  name="permission"
  label="Can edit"
  value="edit"
  checked={permission === "edit"}
  onChange={() => setPermission("edit")}
/>`,
    instructions: [
      "Give all radios in a group the same name.",
      "Use radio controls for mutually exclusive choices.",
      "Select a sensible safe default when possible.",
    ],
  },
  Switch: {
    description: "Changes a setting immediately and communicates its on/off state.",
    import: 'import { Switch } from "siddha-ui-react";',
    code: `<Switch
  label="Email updates"
  checked={emailUpdates}
  onChange={(event) => setEmailUpdates(event.target.checked)}
/>`,
    instructions: [
      "Use for settings that take effect immediately.",
      "Use checkboxes for choices that require a submit action.",
      "Write labels that describe the enabled state.",
    ],
  },
  Slider: {
    description: "Selects a value from a bounded numeric range.",
    import: 'import { Slider } from "siddha-ui-react";',
    code: `<Slider
  label="Interface density"
  min={20}
  max={100}
  value={density}
  onChange={(event) => setDensity(event.target.value)}
/>`,
    instructions: [
      "Always expose a label and visible value.",
      "Choose useful minimum, maximum, and step values.",
      "Prefer a text field when precision matters.",
    ],
  },
  Tabs: {
    description: "Switches between related views within the same context.",
    import: 'import { Tabs } from "siddha-ui-react";',
    code: `<Tabs
  label="Profile sections"
  value={tab}
  onChange={setTab}
  items={[
    { value: "general", label: "General" },
    { value: "security", label: "Security" },
  ]}
/>`,
    instructions: [
      "Keep tab labels short and stable.",
      "Use tabs for sibling views, not sequential workflows.",
      "Persist each view state independently when appropriate.",
    ],
  },
  Pagination: {
    description: "Moves through long result sets with numbered pages, previous, and next controls.",
    import: 'import { Pagination } from "siddha-ui-react";',
    code: `<Pagination
  count={pageCount}
  page={page}
  onPageChange={setPage}
/>`,
    instructions: [
      "Keep the current page synchronized with the displayed records.",
      "Disable Previous on the first page and Next on the final page.",
      "Announce page changes and retain a stable result range after filtering.",
    ],
  },
  Alert: {
    description: "Communicates an important inline status or action result.",
    import: 'import { Alert } from "siddha-ui-react";',
    code: `<Alert tone="info" title="Workspace synced">
  The latest theme tokens are now available.
</Alert>`,
    instructions: [
      "Use the error tone only for actionable problems.",
      "Keep the title scannable and the body specific.",
      "Dismissible alerts must have an accessible close button.",
    ],
  },
  Progress: {
    description: "Represents known completion for a task or process.",
    import: 'import { Progress } from "siddha-ui-react";',
    code: `<Progress label="Uploading files" value={progress} />`,
    instructions: [
      "Use determinate progress only when completion is measurable.",
      "Include a human-readable label.",
      "Use indeterminate feedback for unknown-duration work.",
    ],
  },
  DataTable: {
    description: "Displays structured records with reusable cell renderers.",
    import: 'import { DataTable } from "siddha-ui-react";',
    code: `<DataTable
  rowKey="id"
  columns={[
    { key: "name", label: "Member" },
    { key: "role", label: "Role" },
  ]}
  rows={members}
/>`,
    instructions: [
      "Use clear, unique row keys.",
      "Keep column headers concise.",
      "Provide a useful empty state and preserve horizontal scrolling on small screens.",
    ],
  },
  Avatar: {
    description: "Represents a person or entity with initials or an image.",
    import: 'import { Avatar } from "siddha-ui-react";',
    code: `<Avatar name="Mina Kim" size="md" />`,
    instructions: [
      "Always provide the entity name.",
      "Do not encode essential information in the image alone.",
      "Pair with text at sizes where initials are ambiguous.",
    ],
  },
  Badge: {
    description: "Adds compact status, category, or metadata.",
    import: 'import { Badge } from "siddha-ui-react";',
    code: `<Badge tone="success">Active</Badge>`,
    instructions: [
      "Keep badge text to one or two words.",
      "Pair color with a readable status label.",
      "Do not use badges as primary actions.",
    ],
  },
  Dialog: {
    description: "Focuses attention on a short, blocking task or decision.",
    import: 'import { Dialog } from "siddha-ui-react";',
    code: `<Dialog
  open={open}
  title="Invite a teammate"
  onClose={() => setOpen(false)}
>
  <InviteForm onComplete={() => setOpen(false)} />
</Dialog>`,
    instructions: [
      "Use dialogs only when the current task should pause.",
      "Always provide a clear close action.",
      "Keep the initial focus and content description meaningful.",
    ],
  },
  Popover: {
    description:
      "Anchors contextual content to a trigger without interrupting the current workflow.",
    import: 'import { Popover } from "siddha-ui-react";',
    code: `<Popover
  trigger="Open details"
  position="bottom-start"
  tone="neutral"
>
  <strong>Quick details</strong>
  <p>Context stays close to the action.</p>
</Popover>`,
    instructions: [
      "Anchor contextual content beside its trigger.",
      "Dismiss the panel with outside interaction or Escape.",
      "Do not place essential or complex workflows in a popover.",
    ],
  },
  Modal: {
    description: "Focuses a complete task in a centered or top-positioned blocking surface.",
    import: 'import { Modal } from "siddha-ui-react";',
    code: `<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Review changes"
  position="center"
  size="md"
>
  <ReviewForm />
</Modal>`,
    instructions: [
      "Use a modal for work that pauses the surrounding page.",
      "Provide a clear close action and return focus after dismissal.",
      "Keep confirmation actions in the modal footer.",
    ],
  },
  Drawer: {
    description: "Opens a task-focused panel from the left or right edge of the viewport.",
    import: 'import { Drawer } from "siddha-ui-react";',
    code: `<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Workspace settings"
  position="right"
>
  <SettingsForm />
</Drawer>`,
    instructions: [
      "Use drawers for supporting content, filters, or settings.",
      "Choose a position that matches the navigation model.",
      "Keep the primary action visible at the bottom of the drawer.",
    ],
  },
  Accordion: {
    description: "Progressively discloses related content sections.",
    import: 'import { Accordion } from "siddha-ui-react";',
    code: `<Accordion items={[
  { title: "How is access controlled?", body: "Roles..." },
  { title: "Can I export data?", body: "Yes..." },
]} />`,
    instructions: [
      "Use descriptive summary text.",
      "Keep the default-open state limited.",
      "Avoid hiding essential action guidance in collapsed content.",
    ],
  },
  AutoSelect: {
    description:
      "Combines native text entry and suggestions with browser-provided keyboard behavior.",
    import: 'import { AutoSelect } from "siddha-ui-react";',
    code: `<AutoSelect
  label="Workspace"
  options={["Design systems", "Mobile platform", "Research"]}
  value={workspace}
  onChange={(event) => setWorkspace(event.target.value)}
/>`,
    instructions: [
      "Use for open text entry with useful suggestions.",
      "Provide a stable option list ID.",
      "Do not make the user depend on the suggestion menu.",
    ],
  },
  MultiSelect: {
    description: "Supports selecting several values from a compact checkbox menu.",
    import: 'import { MultiSelect } from "siddha-ui-react";',
    code: `<MultiSelect
  label="Collaborators"
  options={people}
  value={selectedPeople}
  onChange={setSelectedPeople}
/>`,
    instructions: [
      "Show the current selection as a concise summary.",
      "Use checkboxes because selected values are independent.",
      "Keep selected values in controlled parent state.",
    ],
  },
  DatePicker: {
    description: "Uses the native date input for reliable formatting and mobile controls.",
    import: 'import { DatePicker } from "siddha-ui-react";',
    code: `<DatePicker
  label="Start date"
  value={startDate}
  onChange={(event) => setStartDate(event.target.value)}
/>`,
    instructions: [
      "Use ISO dates in component state.",
      "Set min and max only when the product has real constraints.",
      "Provide a text helper when a date has workflow meaning.",
    ],
  },
  Breadcrumbs: {
    description: "Shows the current location within a hierarchy.",
    import: 'import { Breadcrumbs } from "siddha-ui-react";',
    code: `<Breadcrumbs items={["Workspace", "Settings", "Security"]} />`,
    instructions: [
      "Keep the trail short and hierarchical.",
      "Reserve the final item for the current page.",
      "Do not use breadcrumbs as a replacement for primary navigation.",
    ],
  },
  Card: {
    description: "Groups related content and actions into one semantic surface.",
    import: 'import { Card } from "siddha-ui-react";',
    code: `<Card className="team-card">
  <h3>Frontend team</h3>
  <p>12 active members</p>
</Card>`,
    instructions: [
      "Use cards for related information, not every content item.",
      "Keep interactive controls inside the card explicit.",
      "Prefer headings that make each card understandable alone.",
    ],
  },
  Skeleton: {
    description: "Reserves content shape while an asynchronous view loads.",
    import: 'import { Skeleton } from "siddha-ui-react";',
    code: `<div className="profile-loading">
  <Skeleton className="skeleton-avatar" />
  <Skeleton className="skeleton-line" />
</div>`,
    instructions: [
      "Match the approximate shape of the incoming content.",
      "Keep the loading structure stable to limit layout shift.",
      "Motion automatically follows reduced-motion preferences.",
    ],
  },
  Tooltip: {
    description: "Reveals short, contextual help on hover and keyboard focus.",
    import: 'import { Tooltip } from "siddha-ui-react";',
    code: `<Tooltip content="Only workspace owners can change this." />`,
    instructions: [
      "Use tooltips for supplementary information only.",
      "Never put required labels or actions in a tooltip.",
      "Keep tooltip text short enough to scan.",
    ],
  },
  Toast: {
    description:
      "Announces a brief, positionable result without blocking or replacing the current view.",
    import: 'import { Toast } from "siddha-ui-react";',
    code: `<Toast
  message={message}
  tone="success"
  position="bottom-right"
  duration={3000}
  onClose={() => setMessage("")}
/>`,
    instructions: [
      "Choose a corner position that matches the product's notification pattern.",
      "Keep the message concise and specific.",
      "Provide a duration and dismissal action; never place essential instructions only in a toast.",
    ],
  },
};

export function getComponentDocumentation(name, group = "Components") {
  const aliases = {
    Autocomplete: "AutoSelect",
    "Date picker": "DatePicker",
    Breadcrumb: "Breadcrumbs",
    Table: "DataTable",
    List: "Grid",
    Chip: "Badge",
  };
  const documentedName = aliases[name] || name;
  if (documentedComponents[documentedName]) {
    return { ...documentedComponents[documentedName], status: "Component" };
  }
  const componentName = name.replaceAll(" ", "");
  return {
    status: "Pattern recipe",
    description: `A scalable ${name.toLowerCase()} pattern composed with Siddha primitives and semantic React markup.`,
    import: 'import { Button, Card, Badge } from "siddha-ui-react";',
    code: `<Card className="${componentName.toLowerCase()}">
  <Badge>${group}</Badge>
  <h3>${name}</h3>
  {/* Compose the ${name.toLowerCase()} interaction here */}
</Card>`,
    instructions: [
      "Compose the pattern from the smallest semantic primitives.",
      "Keep local state in the nearest owning component.",
      "Add keyboard behavior and an accessible name before publishing the pattern.",
    ],
  };
}

export const members = [
  {
    id: "AN",
    name: "Avery Nguyen",
    role: "Design systems",
    status: "Active",
    activity: "2 min ago",
    color: "#6c5ce7",
  },
  {
    id: "MK",
    name: "Mina Kim",
    role: "Frontend",
    status: "Active",
    activity: "18 min ago",
    color: "#14866d",
  },
  {
    id: "JR",
    name: "Jonah Reed",
    role: "Research",
    status: "Away",
    activity: "1 hr ago",
    color: "#d97745",
  },
  {
    id: "SO",
    name: "Samira Okafor",
    role: "Product",
    status: "Active",
    activity: "3 hr ago",
    color: "#bd4b72",
  },
  {
    id: "LP",
    name: "Leo Park",
    role: "Accessibility",
    status: "Invited",
    activity: "Pending",
    color: "#356fc7",
  },
  {
    id: "EC",
    name: "Elena Costa",
    role: "Engineering",
    status: "Active",
    activity: "Yesterday",
    color: "#7c5fbc",
  },
  {
    id: "NT",
    name: "Noor Tariq",
    role: "Operations",
    status: "Away",
    activity: "Yesterday",
    color: "#b66b28",
  },
  {
    id: "WB",
    name: "Wesley Bell",
    role: "Frontend",
    status: "Active",
    activity: "2 days ago",
    color: "#287f9a",
  },
];
