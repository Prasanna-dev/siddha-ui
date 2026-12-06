export const componentGroups = [
  { id: "overview", label: "Overview", description: "All patterns", count: 50 },
  { id: "actions", label: "Actions", description: "Buttons & menus", count: 9 },
  { id: "forms", label: "Forms", description: "Inputs & controls", count: 12 },
  { id: "navigation", label: "Navigation", description: "Wayfinding", count: 7 },
  { id: "feedback", label: "Feedback", description: "Status & progress", count: 8 },
  { id: "data", label: "Data display", description: "Tables & content", count: 9 },
  { id: "surfaces", label: "Surfaces", description: "Focused surfaces", count: 5 },
];

export const componentCatalog = [
  [
    "Actions",
    "Button",
    "IconButton",
    "ButtonGroup",
    "ContextMenu",
    "Menu",
    "Dropdown",
    "Link",
    "FAB",
    "Toggle",
  ],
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
    "Grid",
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

export const patternSamples = {
  menuActions: [
    { label: "Open project", result: "Project opened" },
    { label: "Rename project", result: "Rename action selected" },
    { label: "Archive project", result: "Archive action selected" },
  ],
  dropdownOptions: ["Create", "Duplicate", "Export"],
  steps: ["Details", "Permissions", "Review"],
  ratings: [1, 2, 3, 4, 5],
  navigationItems: [
    { label: "Overview", href: "#overview" },
    { label: "Components", href: "#catalog" },
    { label: "Principles", href: "#principles" },
  ],
  sidebarItems: [
    { label: "Overview", href: "#overview" },
    { label: "Playground", href: "#playground" },
    { label: "Catalog", href: "#catalog" },
    { label: "Principles", href: "#principles" },
  ],
  bottomNavigationItems: [
    { icon: "⌂", label: "Home", href: "#overview" },
    { icon: "▦", label: "Catalog", href: "#catalog" },
    { icon: "＋", label: "Playground", href: "#playground" },
    { icon: "○", label: "Principles", href: "#principles" },
  ],
  chips: ["React", "Accessible", "Responsive"],
  timelineEvents: [
    { label: "Created", time: "Today, 09:12", complete: true },
    { label: "Reviewed", time: "Today, 10:05", complete: true },
    { label: "Published", time: "Pending", complete: false },
  ],
  members: [
    { id: "AN", name: "Avery Nguyen", role: "Design systems" },
    { id: "MK", name: "Mina Kim", role: "Frontend" },
    { id: "JR", name: "Jonah Reed", role: "Research" },
  ],
};

const sampleArray = (items) => JSON.stringify(items);

const documentedComponents = {
  Button: {
    description: "Triggers an action with clear hierarchy, states, and keyboard support.",
    import: `import { useState } from "react";
import { Button } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<div>
  <Button variant="primary" onClick={() => setNotice("Workspace created")}>
    Create workspace
  </Button>
  <small className="preview-caption" role="status">
    {notice || "Choose values above to test the button."}
  </small>
</div>`,
    instructions: [
      "Choose one primary action per surface.",
      "Use the secondary variant for alternate actions.",
      "Explain destructive actions with explicit text; avoid icon-only uncertainty.",
    ],
  },
  IconButton: {
    description: "Provides a compact action with a required accessible name.",
    import: `import { useState } from "react";
import { IconButton } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<div>
  <IconButton
    label="Favorite component"
    size="md"
    onClick={() => setNotice("Added to favorites")}
  >
    ♡
  </IconButton>
  <small className="preview-caption" role="status">
    {notice || "Icon action preview"}
  </small>
</div>`,
    instructions: [
      "Always provide a descriptive label.",
      "Keep touch targets at least 36px wide.",
      "Use an icon that is familiar in the current context.",
    ],
  },
  ButtonGroup: {
    description: "Groups related single-choice actions into one connected control.",
    import: `import { useState } from "react";
import { ButtonGroup } from "siddha-ui-react";`,
    setup: `const options = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "detail", label: "Detail" },
];
const [view, setView] = useState("list");`,
    code: `<ButtonGroup
  label="View mode"
  value={view}
  onChange={setView}
  options={options}
/>`,
    instructions: [
      "Use for a small, mutually exclusive set.",
      "Keep labels short and parallel.",
      "Store the selected value in parent state.",
    ],
  },
  FileUpload: {
    description: "Accepts user-selected files with an optional type hint and per-file size limits.",
    import: `import { useState } from "react";
import { FileUpload } from "siddha-ui-react";`,
    setup: "const [files, setFiles] = useState([]);",
    code: `<div>
  <FileUpload
    label="Supporting documents"
    accept=".pdf,.png,.jpg,.jpeg"
    min={1024}
    max={10 * 1024 * 1024}
    multiple
    helper="Accepted: .pdf,.png,.jpg,.jpeg. Size per file: 1024–10485760 bytes."
    onChange={(event) => setFiles(Array.from(event.currentTarget.files ?? []))}
  />
  <small className="preview-file-upload__selection" role="status">
    {files.length
      ? files.map((file) => file.name).join(", ")
      : "Files smaller than the minimum or larger than the maximum are rejected."}
  </small>
</div>`,
    instructions: [
      "Pass accepted extensions or MIME types through the accept prop; it guides the picker but is not security validation.",
      "Use min and max as per-file byte limits, and validate file contents and size again on the server.",
      "Explain accepted types and size limits before selection.",
      "Use multiple only when the task supports selecting more than one file.",
    ],
  },
  ContextMenu: {
    description:
      "Shows focused actions for a target through a visible trigger, right-click, or keyboard request.",
    import: `import { useState } from "react";
import { ContextMenu } from "siddha-ui-react";`,
    setup: `const [notice, setNotice] = useState("");
const items = [
  { label: "Open project", shortcut: "Enter", onSelect: () => setNotice("Opened project") },
  { label: "Rename", onSelect: () => setNotice("Rename selected") },
  { type: "separator" },
  { label: "Archive project", destructive: true, onSelect: () => setNotice("Project archived") },
];`,
    code: `<div className="preview-context-menu">
  <ContextMenu
    label="Project card actions"
    menuLabel="Project actions"
    trigger="Actions"
    items={items}
  >
    <article className="preview-context-target">
      <span className="preview-context-target__icon" aria-hidden="true">
        A
      </span>
      <span>
        <strong>Atlas redesign</strong>
        <small>Project · Updated just now</small>
      </span>
    </article>
  </ContextMenu>
  <small className="preview-caption" role="status">
    {notice || "Use Actions, right-click the project, or focus it and press Shift+F10."}
  </small>
</div>`,
    instructions: [
      "Use for actions that apply to the specific clicked or focused target.",
      "Keep the menu concise; provide a visible alternative for essential actions.",
      "Offer a visible trigger for touch users and support keyboard invocation and navigation.",
      "Label both the target and menu, disable unavailable actions, and mark destructive actions clearly.",
    ],
  },
  Input: {
    description: "A labeled text field with helper and error messaging.",
    import: `import { useState } from "react";
import { Input } from "siddha-ui-react";`,
    setup: 'const [name, setName] = useState("");',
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
    import: `import { useState } from "react";
import { Textarea } from "siddha-ui-react";`,
    setup: 'const [brief, setBrief] = useState("");',
    code: `<Textarea
  label="Project brief"
  rows={4}
  value={brief}
  onChange={(event) => setBrief(event.target.value)}
  helper="A helpful multiline example."
/>`,
    instructions: [
      "Choose a useful initial height.",
      "Show a counter only when there is a practical limit.",
      "Allow vertical resizing without breaking the layout.",
    ],
  },
  Select: {
    description: "Uses the native select control for reliable keyboard and mobile behavior.",
    import: `import { useState } from "react";
import { Select } from "siddha-ui-react";`,
    setup: 'const [role, setRole] = useState("Engineer");',
    code: `<Select
  label="Team role"
  value={role}
  onChange={(event) => setRole(event.target.value)}
>
  <option value="Engineer">Engineer</option>
  <option value="Designer">Designer</option>
  <option value="Researcher">Researcher</option>
</Select>`,
    instructions: [
      "Use for familiar, finite option sets.",
      "Prefer autocomplete for long option lists.",
      "Keep the selected value controlled by state.",
    ],
  },
  Checkbox: {
    description: "Captures independent true or false choices.",
    import: `import { useState } from "react";
import { Checkbox } from "siddha-ui-react";`,
    setup: "const [summary, setSummary] = useState(false);",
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
    import: `import { useState } from "react";
import { Radio } from "siddha-ui-react";`,
    setup: 'const [permission, setPermission] = useState("edit");',
    code: `<fieldset>
  <legend>Permission</legend>
  <Radio
    name="permission"
    label="Can edit"
    value="edit"
    checked={permission === "edit"}
    onChange={() => setPermission("edit")}
  />
  <Radio
    name="permission"
    label="Can view"
    value="view"
    checked={permission === "view"}
    onChange={() => setPermission("view")}
  />
</fieldset>`,
    instructions: [
      "Give all radios in a group the same name.",
      "Use radio controls for mutually exclusive choices.",
      "Select a sensible safe default when possible.",
    ],
  },
  Grid: {
    description: "Renders a collection of items with a reusable render function.",
    import: 'import { Card, Grid } from "siddha-ui-react";',
    setup: `const members = ${sampleArray(patternSamples.members)};`,
    code: `<Grid
  items={members}
  renderItem={(member) => (
    <Card key={member.id}>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </Card>
  )}
/>`,
    instructions: [
      "Provide a stable key on the root returned by renderItem.",
      "Keep each rendered item understandable without relying on color alone.",
      "Use a list or table when the content has stronger semantics than a visual grid.",
    ],
  },
  Switch: {
    description: "Changes a setting immediately and communicates its on/off state.",
    import: `import { useState } from "react";
import { Switch } from "siddha-ui-react";`,
    setup: "const [emailUpdates, setEmailUpdates] = useState(false);",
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
    import: `import { useState } from "react";
import { Slider } from "siddha-ui-react";`,
    setup: "const [density, setDensity] = useState(42);",
    code: `<Slider
  label="Interface density"
  min={0}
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
    import: `import { useState } from "react";
import { Card, Tabs } from "siddha-ui-react";`,
    setup: 'const [tab, setTab] = useState("one");',
    code: `<div className="preview-stack preview-wide">
  <Tabs
    label="Navigation example"
    value={tab}
    onChange={setTab}
    items={[
      { value: "one", label: "Overview" },
      { value: "two", label: "Members" },
      { value: "three", label: "Settings" },
    ]}
  />
  <Card className="preview-tab-panel">
    <strong>
      {tab === "two" ? "Members" : tab === "three" ? "Settings" : "Overview"}
    </strong>
    <p>The selected tab controls this connected content panel.</p>
  </Card>
</div>`,
    instructions: [
      "Keep tab labels short and stable.",
      "Use tabs for sibling views, not sequential workflows.",
      "Persist each view state independently when appropriate.",
    ],
  },
  Pagination: {
    description: "Moves through long result sets with numbered pages, previous, and next controls.",
    import: `import { useState } from "react";
import { Pagination } from "siddha-ui-react";`,
    setup: "const pageCount = 5;\nconst [page, setPage] = useState(1);",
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
    code: `<Alert tone="success" title="Success state">
  Your workspace has been updated successfully.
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
    code: `<Progress label="Deployment progress" value={68} tone="success" />`,
    instructions: [
      "Use determinate progress only when completion is measurable.",
      "Include a human-readable label.",
      "Use indeterminate feedback for unknown-duration work.",
    ],
  },
  DataTable: {
    description: "Displays structured records with reusable cell renderers.",
    import: 'import { DataTable } from "siddha-ui-react";',
    setup: `const members = ${sampleArray(patternSamples.members)};`,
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
  Divider: {
    description: "Separates related content while optionally naming the relationship.",
    import: 'import { Divider } from "siddha-ui-react";',
    code: `<Divider label="or continue with" />`,
    instructions: [
      "Use a label only when it clarifies the relationship between sections.",
      "Do not use a visual divider as the only indication of grouping.",
      "Keep the surrounding spacing consistent with the content hierarchy.",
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
    import: `import { useState } from "react";
import { Button, Dialog } from "siddha-ui-react";`,
    setup: "const [open, setOpen] = useState(false);",
    code: `<div className="preview-overlay-trigger">
  <Button variant="secondary" onClick={() => setOpen(true)}>
    Open decision dialog
  </Button>
  <Dialog
    open={open}
    onClose={() => setOpen(false)}
    title="Discard changes?"
  >
    <p>Your workspace has been updated successfully.</p>
    <div className="preview-inline preview-dialog-actions">
      <Button variant="secondary" onClick={() => setOpen(false)}>
        Keep editing
      </Button>
      <Button onClick={() => setOpen(false)}>Discard</Button>
    </div>
  </Dialog>
</div>`,
    instructions: [
      "Use dialogs only when the current task should pause.",
      "Always provide a clear close action.",
      "Keep the initial focus and content description meaningful.",
    ],
  },
  Popover: {
    description:
      "Anchors contextual content to a trigger without interrupting the current workflow.",
    import: `import { useState } from "react";
import { Button, Popover } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<Popover
  trigger="Open popover"
  position="bottom-start"
  tone="success"
>
  <strong>Quick details</strong>
  <p>Your workspace has been updated successfully.</p>
  <Button size="sm" onClick={() => setNotice("Popover action complete")}>
    Apply
  </Button>
  {notice && <p role="status">{notice}</p>}
</Popover>`,
    instructions: [
      "Anchor contextual content beside its trigger.",
      "Dismiss the panel with outside interaction or Escape.",
      "Do not place essential or complex workflows in a popover.",
    ],
  },
  Modal: {
    description: "Focuses a complete task in a centered or top-positioned blocking surface.",
    import: `import { useState } from "react";
import { Button, Modal } from "siddha-ui-react";`,
    setup: "const [open, setOpen] = useState(false);",
    code: `<div className="preview-overlay-trigger">
  <Button onClick={() => setOpen(true)}>Open modal</Button>
  <Modal
    open={open}
    onClose={() => setOpen(false)}
    title="Review changes"
    position="center"
    size="md"
    footer={
      <>
        <Button variant="secondary" onClick={() => setOpen(false)}>
          Cancel
        </Button>
        <Button onClick={() => setOpen(false)}>Confirm</Button>
      </>
    }
  >
    <p>Your workspace has been updated successfully.</p>
  </Modal>
</div>`,
    instructions: [
      "Use a modal for work that pauses the surrounding page.",
      "Provide a clear close action and return focus after dismissal.",
      "Keep confirmation actions in the modal footer.",
    ],
  },
  Drawer: {
    description: "Opens a task-focused panel from the left or right edge of the viewport.",
    import: `import { useState } from "react";
import { Alert, Button, Drawer, Input } from "siddha-ui-react";`,
    setup: "const [open, setOpen] = useState(false);",
    code: `<div className="preview-overlay-trigger">
  <Button variant="secondary" onClick={() => setOpen(true)}>
    Open right drawer
  </Button>
  <Drawer
    open={open}
    onClose={() => setOpen(false)}
    title="Workspace settings"
    position="right"
    size="md"
    footer={<Button onClick={() => setOpen(false)}>Save changes</Button>}
  >
    <Input
      label="Workspace title"
      defaultValue="Your workspace has been updated successfully."
    />
    <Alert tone="success" title="Autosave ready">
      Updates are saved to the current workspace.
    </Alert>
  </Drawer>
</div>`,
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
  {
    title: "How is access controlled?",
    body: "Workspace roles define who can view and update shared resources.",
  },
  {
    title: "Can I export data?",
    body: "Yes. Export options are available from the data toolbar.",
  },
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
    import: `import { useState } from "react";
import { AutoSelect } from "siddha-ui-react";`,
    setup: 'const [workspace, setWorkspace] = useState("");',
    code: `<AutoSelect
  label="Workspace"
  listId="preview-autocomplete"
  options={["Design systems", "Mobile platform", "Research"]}
  value={workspace}
  onChange={(event) => setWorkspace(event.target.value)}
  placeholder="Type to search workspaces"
/>`,
    instructions: [
      "Use for open text entry with useful suggestions.",
      "Provide a stable option list ID.",
      "Do not make the user depend on the suggestion menu.",
    ],
  },
  MultiSelect: {
    description: "Supports selecting several values from a compact checkbox menu.",
    import: `import { useState } from "react";
import { MultiSelect } from "siddha-ui-react";`,
    setup: "const [selectedPeople, setSelectedPeople] = useState([]);",
    code: `<MultiSelect
  label="Collaborators"
  options={["Avery Nguyen", "Mina Kim", "Jonah Reed"]}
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
    import: `import { useState } from "react";
import { DatePicker } from "siddha-ui-react";`,
    setup: 'const [startDate, setStartDate] = useState("");',
    code: `<DatePicker
  label="Start date"
  value={startDate}
  onChange={(event) => setStartDate(event.target.value)}
  helper="Select a date in YYYY-MM-DD format."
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
    code: `<Breadcrumbs items={["Workspace", "Components", "Navigation", "Tabs"]} />`,
    instructions: [
      "Keep the trail short and hierarchical.",
      "Reserve the final item for the current page.",
      "Do not use breadcrumbs as a replacement for primary navigation.",
    ],
  },
  Card: {
    description: "Groups related content and actions into one semantic surface.",
    import: `import { useState } from "react";
import { Badge, Button, Card } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<Card className="preview-card-unique">
  <Badge tone="violet">Card</Badge>
  <h3>Self-contained surface</h3>
  <p>Group one related task, its context, and its primary action.</p>
  <Button size="sm" onClick={() => setNotice("Card action")}>
    Open details
  </Button>
  {notice && <p role="status">{notice}</p>}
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
    code: `<div className="preview-stack">
  <div className="loading-profile">
    <Skeleton animate className="skeleton-avatar" />
    <div>
      <Skeleton animate className="skeleton-line skeleton-line--wide" />
      <Skeleton animate className="skeleton-line" />
    </div>
  </div>
  <Skeleton animate className="skeleton-chart" />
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
    code: `<Tooltip content="Only workspace owners can change this.">i</Tooltip>`,
    instructions: [
      "Use tooltips for supplementary information only.",
      "Never put required labels or actions in a tooltip.",
      "Keep tooltip text short enough to scan.",
    ],
  },
  Toast: {
    description:
      "Announces a brief, positionable result without blocking or replacing the current view.",
    import: `import { useState } from "react";
import { Button, Toast } from "siddha-ui-react";`,
    setup: `const initialMessage = "Your workspace has been updated successfully.";
const [message, setMessage] = useState(initialMessage);`,
    code: `<>
  {message ? (
    <Toast
      message={message}
      tone="success"
      position="bottom-right"
      duration={3000}
      onClose={() => setMessage("")}
    />
  ) : (
    <Button variant="secondary" size="sm" onClick={() => setMessage(initialMessage)}>
      Show notification
    </Button>
  )}
</>`,
    instructions: [
      "Choose a corner position that matches the product's notification pattern.",
      "Keep the message concise and specific.",
      "Provide a duration and dismissal action; never place essential instructions only in a toast.",
    ],
  },
};

const nativePatternImport =
  "// Uses native JSX and app-specific classes; add matching styles in your application.";

const documentedPatterns = {
  Menu: {
    description:
      "Uses a native disclosure to reveal a short list of project actions without reimplementing menu keyboard behavior.",
    import: `import { useState } from "react";
// Uses native disclosure and buttons; import only the package stylesheet.`,
    setup: `const [notice, setNotice] = useState("");
const actions = ${sampleArray(patternSamples.menuActions)};`,
    code: `<div className="preview-menu">
  <details>
    <summary>Project actions</summary>
    <ul>
      {actions.map((action) => (
        <li key={action.label}>
          <button type="button" onClick={() => setNotice(action.result)}>
            {action.label}
          </button>
        </li>
      ))}
    </ul>
  </details>
  {notice && <p role="status">{notice}</p>}
</div>`,
    instructions: [
      "Prefer native disclosure or navigation patterns unless the product requires full menu keyboard behavior.",
      "Keep actions short and specific to the current context.",
      "Do not add role=menu unless you also implement the required arrow-key and focus behavior.",
    ],
  },
  Dropdown: {
    description: "Presents a small, finite command list using the native select control.",
    import: `import { useState } from "react";
import { Select } from "siddha-ui-react";`,
    setup: `const options = ${sampleArray(patternSamples.dropdownOptions)};
const [command, setCommand] = useState(options[0]);`,
    code: `<Select
  label="Choose a command"
  value={command}
  onChange={(event) => setCommand(event.target.value)}
>
  {options.map((option) => (
    <option key={option} value={option}>
      {option}
    </option>
  ))}
</Select>`,
    instructions: [
      "Use a native select for a short list of commands.",
      "Provide a persistent label and controlled value.",
      "Use a searchable combobox only when the option set is large enough to justify it.",
    ],
  },
  Link: {
    description: "Provides a descriptive link to a related part of the current documentation.",
    import: nativePatternImport,
    code: `<a className="preview-link" href="#catalog">
  Open component reference <span aria-hidden="true">↗</span>
</a>`,
    instructions: [
      "Use an anchor for navigation and a button for an action.",
      "Make the link purpose clear from its text.",
      "Treat decorative arrows as hidden from assistive technology.",
    ],
  },
  FAB: {
    description:
      "Provides one prominent creation action with a clear accessible name and visible result.",
    import: `import { useState } from "react";
import { Button } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<div className="preview-fab-wrap">
  <Button
    className="preview-fab"
    aria-label="Create item"
    onClick={() => setNotice("New item created")}
  >
    +
  </Button>
  {notice && <p role="status">{notice}</p>}
</div>`,
    instructions: [
      "Use a floating action button for the single most common creation action on a view.",
      "Give an icon-only action a concise accessible name.",
      "Keep it clear of content and provide visible feedback after activation.",
    ],
  },
  Toggle: {
    description: "Composes the exported Switch to change a setting immediately.",
    import: `import { useState } from "react";
import { Switch } from "siddha-ui-react";`,
    setup: "const [enabled, setEnabled] = useState(false);",
    code: `<Switch
  label="Enable live preview"
  checked={enabled}
  onChange={(event) => setEnabled(event.target.checked)}
/>`,
    instructions: [
      "Use a switch only when changing the setting takes effect immediately.",
      "Keep its label stable and describe the setting rather than the resulting action.",
      "Use a checkbox when the choice is submitted with a larger form.",
    ],
  },
  Rating: {
    description: "Captures one rating with individually named buttons and a single pressed value.",
    import: 'import { useState } from "react";',
    setup: `const ratings = ${sampleArray(patternSamples.ratings)};
const [rating, setRating] = useState(4);`,
    code: `<div className="preview-rating" role="group" aria-label="Rate this experience">
  {ratings.map((score) => (
    <button
      type="button"
      key={score}
      className={score <= rating ? "is-active" : ""}
      aria-label={"Set rating to " + score + " out of 5"}
      aria-pressed={score === rating}
      onClick={() => setRating(score)}
    >
      ★
    </button>
  ))}
</div>`,
    instructions: [
      "Give every star a text name; never rely on the icon alone.",
      "Expose the chosen value and keep the interaction keyboard operable.",
      "Describe what is being rated and what each end of the scale means when the context is not obvious.",
    ],
  },
  "Time picker": {
    description: "Uses the native time input through the exported Input component.",
    import: `import { useState } from "react";
import { Input } from "siddha-ui-react";`,
    setup: 'const [meetingTime, setMeetingTime] = useState("");',
    code: `<Input
  label="Meeting time"
  type="time"
  value={meetingTime}
  onChange={(event) => setMeetingTime(event.target.value)}
  helper="Choose a time in your local timezone."
/>`,
    instructions: [
      "Use the native time input for platform-specific keyboard and touch controls.",
      "Keep the value in the browser's normalized time format.",
      "State the relevant timezone when the time is not local to the user.",
    ],
  },
  Stepper: {
    description: "Shows ordered progress and lets users revisit steps in a short workflow.",
    import: 'import { useState } from "react";',
    setup: `const steps = ${sampleArray(patternSamples.steps)};
const [activeStep, setActiveStep] = useState(0);`,
    code: `<div>
  <ol className="preview-stepper" aria-label="Workspace setup progress">
    {steps.map((step, index) => (
      <li className={index <= activeStep ? "is-complete" : ""} key={step}>
        <button
          type="button"
          aria-label={"Go to step " + (index + 1) + ": " + step}
          aria-current={index === activeStep ? "step" : undefined}
          onClick={() => setActiveStep(index)}
        >
          {index + 1}
        </button>
        <span>{step}</span>
      </li>
    ))}
  </ol>
  <p aria-live="polite">
    Step {activeStep + 1} of {steps.length}: {steps[activeStep]}
  </p>
</div>`,
    instructions: [
      "Show progress only when the task has a meaningful sequence.",
      "Make completed steps revisitable when the workflow allows it.",
      "Expose the current step in text, not only through color or position.",
    ],
  },
  Navbar: {
    description: "Groups primary product destinations in a named navigation landmark.",
    import: 'import { useState } from "react";',
    setup: `const items = ${sampleArray(patternSamples.navigationItems)};
const [activeItem, setActiveItem] = useState("Overview");`,
    code: `<nav className="preview-navbar" aria-label="Product navigation">
  <strong>Siddha</strong>
  {items.map((item) => (
    <a
      key={item.label}
      href={item.href}
      aria-current={activeItem === item.label ? "page" : undefined}
      className={activeItem === item.label ? "is-active" : ""}
      onClick={() => setActiveItem(item.label)}
    >
      {item.label}
    </a>
  ))}
</nav>`,
    instructions: [
      "Use links for destinations and give the navigation landmark a unique label.",
      "Mark the current destination with aria-current=page.",
      "Keep the primary navigation concise and preserve a separate mobile strategy when needed.",
    ],
  },
  Sidebar: {
    description: "Provides labeled secondary navigation for workspace sections.",
    import: 'import { useState } from "react";',
    setup: `const items = ${sampleArray(patternSamples.sidebarItems)};
const [activeItem, setActiveItem] = useState("Overview");`,
    code: `<nav className="preview-sidebar" aria-label="Workspace sections">
  <span>Workspace</span>
  {items.map((item) => (
    <a
      key={item.label}
      href={item.href}
      aria-current={activeItem === item.label ? "page" : undefined}
      className={activeItem === item.label ? "is-active" : ""}
      onClick={() => setActiveItem(item.label)}
    >
      <span className="preview-sidebar__icon" aria-hidden="true" />
      {item.label}
    </a>
  ))}
</nav>`,
    instructions: [
      "Use a nav landmark with a descriptive label.",
      "Represent destinations with links and mark the active page programmatically.",
      "Keep section labels and focus indicators visible in every theme.",
    ],
  },
  "Bottom navigation": {
    description: "Provides a compact set of primary destinations for a narrow viewport.",
    import: 'import { useState } from "react";',
    setup: `const items = ${sampleArray(patternSamples.bottomNavigationItems)};
const [activeItem, setActiveItem] = useState("Home");`,
    code: `<nav className="preview-bottom-nav" aria-label="Mobile navigation">
  {items.map((item) => (
    <a
      key={item.label}
      href={item.href}
      aria-current={activeItem === item.label ? "page" : undefined}
      className={activeItem === item.label ? "is-active" : ""}
      onClick={() => setActiveItem(item.label)}
    >
      <span aria-hidden="true">{item.icon}</span>
      {item.label}
    </a>
  ))}
</nav>`,
    instructions: [
      "Limit the bar to the most important destinations.",
      "Pair every icon with visible text and mark the current destination.",
      "Ensure the navigation does not cover content or device safe areas.",
    ],
  },
  Spinner: {
    description: "Communicates an indeterminate wait with a visible status message.",
    import: nativePatternImport,
    code: `<div className="preview-spinner-wrap" role="status">
  <span className="preview-spinner" aria-hidden="true" />
  <span>Syncing workspace</span>
</div>`,
    instructions: [
      "Use indeterminate motion only when progress cannot be measured.",
      "Pair the visual indicator with a concise text status.",
      "Avoid announcing repeated updates and respect reduced-motion preferences.",
    ],
  },
  "Empty state": {
    description: "Explains why a view is empty and offers one clear next action.",
    import: `import { useState } from "react";
import { Button } from "siddha-ui-react";`,
    setup: 'const [notice, setNotice] = useState("");',
    code: `<section className="preview-empty" aria-labelledby="empty-state-title">
  <span aria-hidden="true">◇</span>
  <h2 id="empty-state-title">No saved views yet</h2>
  <p>Create a view to keep your preferred filters and columns together.</p>
  <Button onClick={() => setNotice("View creation started")}>Create view</Button>
  {notice && <p role="status">{notice}</p>}
</section>`,
    instructions: [
      "Distinguish a genuinely empty result from a loading or error state.",
      "Explain what belongs here and how to add the first item.",
      "Offer one primary action and announce its result.",
    ],
  },
  Chip: {
    description: "Builds selectable filter chips from native buttons with explicit pressed state.",
    import: 'import { useState } from "react";',
    setup: `const chips = ${sampleArray(patternSamples.chips)};
const [selectedChip, setSelectedChip] = useState(chips[0]);`,
    code: `<div className="preview-chips" role="group" aria-label="Filter by topic">
  {chips.map((chip) => (
    <button
      type="button"
      key={chip}
      className={selectedChip === chip ? "is-active" : ""}
      aria-pressed={selectedChip === chip}
      onClick={() => setSelectedChip(chip)}
    >
      {chip}
    </button>
  ))}
</div>`,
    instructions: [
      "Use a button with aria-pressed for a toggleable filter.",
      "Do not show a remove icon unless activating it actually removes the chip.",
      "Use a checkbox group instead when multiple filters can be selected simultaneously.",
    ],
  },
  Timeline: {
    description: "Presents ordered events using a semantic list and readable timestamps.",
    import: nativePatternImport,
    setup: `const events = ${sampleArray(patternSamples.timelineEvents)};`,
    code: `<ol className="preview-timeline" aria-label="Project timeline">
  {events.map((event, index) => (
    <li className={event.complete ? "is-complete" : ""} key={event.label}>
      <span aria-hidden="true">{index + 1}</span>
      <div>
        <strong>{event.label}</strong>
        <time>{event.time}</time>
      </div>
    </li>
  ))}
</ol>`,
    instructions: [
      "Use an ordered list when sequence matters.",
      "Pair timestamps with event names and ensure the order is clear without color.",
      "Use machine-readable dateTime values when the source provides exact dates.",
    ],
  },
  Stat: {
    description: "Summarizes a small set of ordered milestones with a labeled metric.",
    import: nativePatternImport,
    setup: `const milestoneCount = ${patternSamples.timelineEvents.length};`,
    code: `<div className="preview-stat-wrap">
  <dl className="preview-stat">
    <div>
      <dt>Milestones in this release</dt>
      <dd>{milestoneCount}</dd>
    </div>
  </dl>
  <p>Created, reviewed, and published</p>
</div>`,
    instructions: [
      "Give each value an explicit label and an appropriate unit.",
      "Use a definition list for label-value metrics.",
      "Show comparison periods and source context when presenting a trend.",
    ],
  },
  Toolbar: {
    description: "Groups related formatting controls and a separate sharing action.",
    import: `import { useState } from "react";
import { Button, ButtonGroup, Divider } from "siddha-ui-react";`,
    setup: `const [format, setFormat] = useState("bold");
const [notice, setNotice] = useState("");`,
    code: `<div>
  <div className="preview-toolbar">
    <ButtonGroup
      label="Formatting"
      value={format}
      onChange={setFormat}
      options={[
        { value: "bold", label: "B" },
        { value: "italic", label: "I" },
        { value: "underline", label: "U" },
      ]}
    />
    <Divider />
    <Button
      size="sm"
      variant="secondary"
      onClick={() => setNotice("Share link copied")}
    >
      Share
    </Button>
  </div>
  {notice && <p role="status">{notice}</p>}
</div>`,
    instructions: [
      "Group only actions that belong to the same task.",
      "Give icon-only controls accessible names and tooltips where needed.",
      "Keep primary actions distinct and announce asynchronous results.",
    ],
  },
};

export function getComponentDocumentation(name, group = "Components") {
  const aliases = {
    Autocomplete: "AutoSelect",
    "File upload": "FileUpload",
    "Date picker": "DatePicker",
    Breadcrumb: "Breadcrumbs",
    Table: "DataTable",
  };
  const documentedName = aliases[name] || name;
  if (documentedComponents[documentedName]) {
    return { ...documentedComponents[documentedName], status: "Component" };
  }
  if (documentedPatterns[name]) {
    return { ...documentedPatterns[name], status: "Pattern recipe" };
  }
  const componentName = name.toLowerCase().replaceAll(" ", "-");
  return {
    status: "Pattern recipe",
    description: `${name} is a usage pattern, not a standalone Siddha UI export. Start with this scaffold and adapt it to the interaction you need.`,
    import: 'import { Button, Card } from "siddha-ui-react";',
    code: `<Card className="${componentName}">
  <h3>${name}</h3>
  <p>Describe the purpose of this ${name.toLowerCase()} pattern.</p>
  <Button variant="secondary" onClick={handleAction}>
    Continue
  </Button>
</Card>`,
    instructions: [
      "This recipe is not a standalone component; import and compose the primitives shown above.",
      "Replace the sample content and implement the interaction for your product.",
      "Keep controls keyboard accessible and give each interactive region a clear name.",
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
