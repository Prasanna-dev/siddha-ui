import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Alert,
  AutoSelect,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  DataTable,
  Dialog,
  Divider,
  Drawer,
  IconButton,
  Input,
  MultiSelect,
  Modal,
  Pagination,
  Popover,
  Progress,
  Radio,
  Select,
  Skeleton,
  Slider,
  Switch,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
} from "./components.jsx";
import { componentCatalog, componentGroups, getComponentDocumentation, members } from "./data.js";

const icons = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  bolt: <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z" />,
  controls: (
    <>
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="2" />
      <circle cx="15" cy="17" r="2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  code: (
    <>
      <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
    </>
  ),
};

function SvgIcon({ name, size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Siddha UI home">
      <span className="brand-mark">S</span>
      <span>
        Siddha<span>UI</span>
      </span>
    </a>
  );
}

function Header({ dark, onToggleTheme, onToggleMenu, onOpenSearch }) {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <IconButton className="menu-button" label="Open component menu" onClick={onToggleMenu}>
          <SvgIcon name="menu" />
        </IconButton>
        <Brand />
        <Badge tone="violet">v1.0.0</Badge>
      </div>
      <div className="header-search" role="search">
        <SvgIcon name="search" />
        <input
          aria-label="Search components"
          placeholder="Search components..."
          onFocus={onOpenSearch}
        />
        <kbd>⌘ K</kbd>
      </div>
      <div className="app-header__right">
        <a href="#catalog">Components</a>
        <a href="#principles">Principles</a>
        <IconButton label={dark ? "Use light theme" : "Use dark theme"} onClick={onToggleTheme}>
          <SvgIcon name="sun" />
        </IconButton>
        <Button
          size="sm"
          onClick={() =>
            document.querySelector("#playground")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <SvgIcon name="code" size={16} /> Playground
        </Button>
      </div>
    </header>
  );
}

function Sidebar({ active, onSelect, open, onClose }) {
  const iconNames = ["grid", "bolt", "controls", "compass", "chart", "layers", "grid"];
  return (
    <>
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <div className="sidebar__heading">
          <span>Library</span>
          <IconButton label="Close component menu" onClick={onClose}>
            ×
          </IconButton>
        </div>
        <nav aria-label="Component categories">
          {componentGroups.map((group, index) => (
            <button
              key={group.id}
              className={active === group.id ? "is-active" : ""}
              onClick={() => {
                onSelect(group.id);
                onClose();
              }}
            >
              <SvgIcon name={iconNames[index]} />
              <span>
                <strong>{group.label}</strong>
                <small>{group.description}</small>
              </span>
              <Badge>{group.count}</Badge>
            </button>
          ))}
        </nav>
        <div className="sidebar-tip">
          <span className="sidebar-tip__icon">✦</span>
          <strong>Design your way</strong>
          <p>Tokenized themes, composable APIs, and accessible defaults.</p>
        </div>
        <div className="sidebar-meta">
          <span>
            <i />
            All systems operational
          </span>
          <small>React 19 · WCAG 2.2 AA</small>
        </div>
      </aside>
      <button
        className={`sidebar-scrim ${open ? "is-visible" : ""}`}
        aria-label="Close menu"
        onClick={onClose}
      />
    </>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="overview">
      <div className="hero-copy">
        <Badge tone="violet">
          <span className="live-dot" /> Open, modular React system
        </Badge>
        <h1>
          Build interfaces
          <br />
          people <em>remember.</em>
        </h1>
        <p>
          A thoughtfully engineered component library for expressive, accessible products. Compose
          quickly, customize deeply, and scale with confidence.
        </p>
        <div className="hero-actions">
          <Button
            onClick={() =>
              document.querySelector("#playground")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore components <span>→</span>
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <SvgIcon name="grid" size={16} /> View all 49
          </Button>
        </div>
        <div className="hero-facts">
          <span>
            <strong>49</strong> UI patterns
          </span>
          <i />
          <span>
            <strong>Focus</strong> ready
          </span>
          <i />
          <span>
            <strong>∞</strong> customizable
          </span>
        </div>
      </div>
      <div className="component-canvas" aria-label="Abstract component composition">
        <div className="canvas-grid" />
        <div className="canvas-orb" />
        <div className="floating-window profile-window">
          <div className="window-bar">
            <i />
            <i />
            <i />
            <span>team-preview.tsx</span>
          </div>
          <div className="profile-row">
            <Avatar name="Mina Kim" />
            <div>
              <strong>Mina Kim</strong>
              <small>Frontend engineer</small>
            </div>
            <Badge tone="success">Active</Badge>
          </div>
          <div className="profile-stats">
            <span>
              <small>Projects</small>
              <strong>24</strong>
            </span>
            <span>
              <small>Components</small>
              <strong>186</strong>
            </span>
          </div>
          <div className="avatar-stack">
            <Avatar name="AN" size="sm" />
            <Avatar name="JR" size="sm" />
            <Avatar name="SO" size="sm" />
            <span>+8</span>
          </div>
        </div>
        <div className="floating-window controls-window">
          <div className="control-preview">
            <span>Design density</span>
            <strong>Comfortable</strong>
          </div>
          <div className="segmented-preview">
            <span />
            <span className="active" />
            <span />
          </div>
          <div className="slider-preview">
            <i />
            <b />
          </div>
        </div>
        <div className="floating-pill pill-top">
          <span>✓</span> Ready to ship
        </div>
        <div className="floating-pill pill-bottom">
          <span className="pulse-ring" /> Live preview
        </div>
        <div className="cursor-label">
          <span>↖</span> You
        </div>
      </div>
    </section>
  );
}

function FormsDemo({ notify }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Design systems");
  const [membersValue, setMembersValue] = useState(["Avery Nguyen"]);
  const [permission, setPermission] = useState("edit");
  const [updates, setUpdates] = useState(true);
  const [notes, setNotes] = useState("");
  return (
    <Card className="demo-card forms-demo">
      <div className="demo-card__heading">
        <div>
          <span className="example-number">01</span>
          <div>
            <h2>Forms, without friction</h2>
            <p>Clear labels, useful help, and predictable validation states.</p>
          </div>
        </div>
        <Badge tone="neutral">Interactive</Badge>
      </div>
      <div className="form-grid">
        <Input
          label="Workspace name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Orbit redesign"
          helper="Visible to everyone in your workspace."
        />
        <Select
          label="Primary focus"
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option>Design systems</option>
          <option>Product development</option>
          <option>Accessibility</option>
          <option>Research</option>
        </Select>
        <MultiSelect
          label="Collaborators"
          options={["Avery Nguyen", "Mina Kim", "Jonah Reed", "Samira Okafor"]}
          value={membersValue}
          onChange={setMembersValue}
        />
        <Input label="Start date" type="date" />
        <fieldset className="form-fieldset">
          <legend>Permissions</legend>
          <div className="choice-row">
            <Radio
              name="permission"
              label="View"
              checked={permission === "view"}
              onChange={() => setPermission("view")}
            />
            <Radio
              name="permission"
              label="Edit"
              checked={permission === "edit"}
              onChange={() => setPermission("edit")}
            />
            <Radio
              name="permission"
              label="Manage"
              checked={permission === "manage"}
              onChange={() => setPermission("manage")}
            />
          </div>
        </fieldset>
        <div className="form-fieldset">
          <span className="legend">Preferences</span>
          <Switch
            label="Email me updates"
            checked={updates}
            onChange={(event) => setUpdates(event.target.checked)}
          />
        </div>
        <Textarea
          className="form-span"
          label="Project brief"
          rows="3"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="What are you creating?"
          helper={`${notes.length}/240 characters`}
          maxLength={240}
        />
      </div>
      <div className="demo-card__footer">
        <span>Changes stay in this browser session.</span>
        <div>
          <Button
            variant="secondary"
            onClick={() => {
              setName("");
              setNotes("");
              setMembersValue([]);
            }}
          >
            Reset
          </Button>
          <Button
            onClick={() =>
              notify(name.trim() ? `"${name.trim()}" is ready` : "Add a workspace name to continue")
            }
          >
            Save workspace
          </Button>
        </div>
      </div>
    </Card>
  );
}

function FeedbackDemo() {
  const [density, setDensity] = useState(62);
  const [showAlert, setShowAlert] = useState(true);
  return (
    <div className="demo-mini-grid">
      <Card className="demo-mini-card">
        <div className="mini-card-title">
          <span>Feedback</span>
          <Badge tone="success">Live</Badge>
        </div>
        <h3>Clear at a glance</h3>
        {showAlert && (
          <Alert tone="info" title="Your system is synced" onClose={() => setShowAlert(false)}>
            The latest token changes are live.
          </Alert>
        )}
        <Progress label="Onboarding completed" value={78} />
        <div className="density-control">
          <Slider
            label="Interface density"
            min="20"
            max="100"
            value={density}
            onChange={(event) => setDensity(event.target.value)}
          />
          <Tooltip content="Controls compactness across each component." />
        </div>
      </Card>
      <Card className="demo-mini-card">
        <div className="mini-card-title">
          <span>Loading</span>
          <Badge>Preview</Badge>
        </div>
        <h3>Motion with purpose</h3>
        <div className="loading-profile">
          <Skeleton className="skeleton-avatar" />
          <div>
            <Skeleton className="skeleton-line skeleton-line--wide" />
            <Skeleton className="skeleton-line" />
          </div>
        </div>
        <Skeleton className="skeleton-chart" />
        <div className="skeleton-rows">
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </div>
      </Card>
    </div>
  );
}

function DataDemo() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () =>
      members.filter(
        (member) =>
          `${member.name} ${member.role}`.toLowerCase().includes(query.toLowerCase()) &&
          (status === "All" || member.status === status),
      ),
    [query, status],
  );
  const perPage = 5;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, pages);
  const rows = filtered.slice((safePage - 1) * perPage, safePage * perPage);
  useEffect(() => setPage(1), [query, status]);
  return (
    <Card className="demo-card data-demo">
      <div className="data-demo__header">
        <div>
          <h2>Team directory</h2>
          <p>One connected set of data patterns.</p>
        </div>
        <Button size="sm">
          Invite member <span>+</span>
        </Button>
      </div>
      <div className="data-toolbar">
        <Input
          className="table-search"
          aria-label="Search team members"
          placeholder="Search people or roles..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Away</option>
          <option>Invited</option>
        </Select>
      </div>
      <DataTable
        rowKey="id"
        columns={[
          {
            key: "name",
            label: "Member",
            render: (member) => (
              <span className="member-cell">
                <Avatar name={member.name} className={`avatar-${member.color.slice(1)}`} />
                <span>
                  <strong>{member.name}</strong>
                  <small>{member.role}</small>
                </span>
              </span>
            ),
          },
          {
            key: "status",
            label: "Status",
            render: (member) => (
              <Badge
                tone={
                  member.status === "Active"
                    ? "success"
                    : member.status === "Away"
                      ? "warning"
                      : "neutral"
                }
              >
                <span className="status-dot" />
                {member.status}
              </Badge>
            ),
          },
          { key: "activity", label: "Last active" },
          {
            key: "actions",
            label: "",
            render: () => <IconButton label="Open member actions">•••</IconButton>,
          },
        ]}
        rows={rows}
        emptyMessage="No members match those filters."
      />
      <div className="table-footer">
        <span>
          Showing {rows.length ? (safePage - 1) * perPage + 1 : 0}–
          {Math.min(safePage * perPage, filtered.length)} of {filtered.length}
        </span>
        <ButtonGroup
          label="Table pages"
          value={safePage}
          onChange={setPage}
          options={Array.from({ length: pages }, (_, index) => ({
            value: index + 1,
            label: String(index + 1),
          }))}
        />
      </div>
    </Card>
  );
}

function Playground({ notify }) {
  const [tab, setTab] = useState("forms");
  return (
    <section className="playground-section" id="playground">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Interactive playground</span>
          <h2>
            See the system <em>in action.</em>
          </h2>
        </div>
        <p>Real components, real states, and a consistent foundation across every pattern.</p>
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "forms", label: "Form controls" },
          { value: "data", label: "Data display" },
          { value: "feedback", label: "Feedback" },
        ]}
        label="Component examples"
      />
      <div className="playground-panel">
        {tab === "forms" && <FormsDemo notify={notify} />}
        {tab === "data" && <DataDemo />}
        {tab === "feedback" && <FeedbackDemo />}
      </div>
    </section>
  );
}

function ComponentDocumentation({ component, group, onClose, notify }) {
  const [copied, setCopied] = useState(false);
  const [sample, setSample] = useState("");
  const [previewProps, setPreviewProps] = useState({
    variant: "primary",
    size: "md",
    tone: "success",
    label: "Workspace name",
    content: "Your workspace has been updated successfully.",
    pages: 5,
    position:
      component === "Popover"
        ? "bottom-start"
        : component === "Modal"
          ? "center"
          : component === "Drawer"
            ? "right"
            : "bottom-right",
    disabled: false,
    error: false,
    progress: 68,
    animate: true,
  });
  const updatePreviewProp = (key, value) =>
    setPreviewProps((current) => ({ ...current, [key]: value }));
  if (!component) return null;
  const documentation = getComponentDocumentation(component, group);
  const livePropsCode = getLivePropsCode(component, previewProps, sample);
  const fullCode = `${documentation.import}\n\nexport function ${component.replaceAll(" ", "")}Example() {\n  return (\n    ${documentation.code}\n  );\n}`;
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(fullCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
      notify(`${component} code copied`);
    } catch {
      notify("Clipboard access is unavailable. Select the code to copy it.");
    }
  };
  return (
    <section className="component-docs" id="component-documentation">
      <div className="docs-topbar">
        <Breadcrumbs items={["Components", group, component]} />
        <Button variant="secondary" size="sm" onClick={onClose}>
          ← Back to catalog
        </Button>
      </div>
      <div className="docs-heading">
        <div>
          <span className="section-kicker">{documentation.status}</span>
          <h2>{component}</h2>
          <p>{documentation.description}</p>
        </div>
        <Badge tone={documentation.status === "Component" ? "success" : "violet"}>
          {documentation.status}
        </Badge>
      </div>
      <div className="install-card">
        <span>Installation</span>
        <code>npm install github:Prasanna-dev/siddha-ui</code>
        <p>
          Install the GitHub package alongside React 18 or newer. After registry publication, the
          same package can be installed as <strong>siddha-ui-react</strong>.
        </p>
        <code>{`import "siddha-ui-react/styles.css";\n${documentation.import}`}</code>
      </div>
      <div className="docs-grid">
        <div className="code-panel">
          <div className="code-panel__bar">
            <span>
              <i />
              <i />
              <i />
            </span>
            <small>Example.jsx</small>
            <Button variant="secondary" size="sm" onClick={copyCode}>
              {copied ? "Copied" : "Copy code"}
            </Button>
          </div>
          <pre>
            <code>{fullCode}</code>
          </pre>
        </div>
        <div className="docs-example">
          <span className="docs-example__label">Live example</span>
          <PreviewProps component={component} value={previewProps} onChange={updatePreviewProp} />
          <div className="live-props">
            <div>
              <strong>Props for this result</strong>
              <small>Pass these values to reproduce the preview</small>
            </div>
            <pre>
              <code>{livePropsCode}</code>
            </pre>
          </div>
          <div className="docs-example__canvas">
            <ComponentPreview
              name={component}
              value={sample}
              onChange={setSample}
              previewProps={previewProps}
            />
          </div>
          <div className="usage-list">
            <h3>Usage notes</h3>
            <ol>
              {documentation.instructions.map((instruction) => (
                <li key={instruction}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function getLivePropsCode(component, props, sample) {
  const aliases = {
    Autocomplete: "AutoSelect",
    "Date picker": "DatePicker",
    Breadcrumb: "Breadcrumbs",
    Table: "DataTable",
    Chip: "Badge",
  };
  const componentName = aliases[component] || component.replaceAll(" ", "");
  const lines = [];
  const addString = (key, value) => lines.push(`${key}=${JSON.stringify(value)}`);
  const addExpression = (key, value) => lines.push(`${key}={${value}}`);

  if (component === "Button") {
    addString("variant", props.variant);
    addString("size", props.size);
  }
  if (component === "IconButton") addString("size", props.size);
  if (["Button", "IconButton", "ButtonGroup"].includes(component)) {
    addExpression("disabled", props.disabled);
  }
  if (
    [
      "Input",
      "Textarea",
      "Select",
      "Autocomplete",
      "Checkbox",
      "Radio",
      "Switch",
      "Slider",
      "Date picker",
      "Time picker",
    ].includes(component)
  ) {
    addString("label", props.label);
    addExpression("disabled", props.disabled);
  }
  if (["Input", "Textarea", "Select", "Autocomplete"].includes(component)) {
    addExpression("error", props.error ? '"Please enter a valid value."' : "undefined");
  }
  if (["Input", "Textarea", "Select", "Slider", "Date picker", "Time picker"].includes(component)) {
    addString("value", String(sample));
  }
  if (component === "Checkbox") addExpression("checked", sample === "checked");
  if (component === "Radio") addExpression("checked", sample === "one");
  if (component === "Switch") addExpression("checked", sample === "on");
  if (component === "ButtonGroup") addString("value", sample || "list");
  if (["Alert", "Toast", "Progress", "Badge", "Popover"].includes(component)) {
    addString("tone", props.tone);
  }
  if (component === "Progress") addExpression("value", Number(props.progress));
  if (component === "Skeleton") addExpression("animate", props.animate);
  if (["Avatar", "Modal", "Drawer"].includes(component)) addString("size", props.size);
  if (["Toast", "Popover", "Modal", "Drawer"].includes(component)) {
    addString("position", props.position);
  }
  if (component === "Toast") {
    addString("message", props.content);
    addExpression("duration", 3000);
  }
  if (component === "Pagination") {
    const count = Math.max(2, Math.min(9, Number(props.pages) || 5));
    addExpression("count", count);
    addExpression("page", Math.min(Math.max(1, Number(sample) || 1), count));
    lines.push("onPageChange={setPage}");
  }
  if (["Alert", "Modal", "Dialog", "Drawer"].includes(component)) {
    addString("title", props.label);
  }
  if (component === "Popover") addString("trigger", props.label || "Open popover");
  if (component === "Tooltip") addString("content", props.content);
  if (["Alert", "Popover", "Modal", "Dialog", "Drawer"].includes(component)) {
    addString("children", props.content);
  }
  if (["Modal", "Dialog", "Drawer"].includes(component)) {
    lines.push("open={open}");
    lines.push("onClose={() => setOpen(false)}");
  }

  const propsText = lines.map((line) => `  ${line}`).join("\n");
  return propsText ? `<${componentName}\n${propsText}\n/>` : `<${componentName} />`;
}

function PreviewProps({ component, value, onChange }) {
  const supportsDisabled = [
    "Button",
    "IconButton",
    "ButtonGroup",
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
  ].includes(component);
  const supportsLabel = [
    "Input",
    "Textarea",
    "Select",
    "Autocomplete",
    "Checkbox",
    "Radio",
    "Switch",
    "Slider",
    "Date picker",
    "Time picker",
    "Popover",
    "Modal",
    "Dialog",
    "Drawer",
  ].includes(component);
  const supportsError = [
    "Input",
    "Textarea",
    "Select",
    "Autocomplete",
    "Date picker",
    "Time picker",
  ].includes(component);
  const supportsTone = ["Alert", "Toast", "Progress", "Badge", "Popover"].includes(component);
  const supportsSize = ["Button", "IconButton", "Avatar", "Modal", "Drawer"].includes(component);
  const supportsData = [
    "Alert",
    "Toast",
    "Popover",
    "Modal",
    "Dialog",
    "Drawer",
    "Tooltip",
  ].includes(component);
  const supportsPosition = ["Toast", "Popover", "Modal", "Drawer"].includes(component);
  const positionOptions = {
    Toast: ["top-left", "top-right", "bottom-left", "bottom-right"],
    Popover: ["top-start", "top-end", "bottom-start", "bottom-end"],
    Modal: ["center", "top"],
    Drawer: ["left", "right"],
  }[component];
  const hasControls =
    component === "Button" ||
    component === "IconButton" ||
    component === "ButtonGroup" ||
    supportsDisabled ||
    supportsLabel ||
    supportsError ||
    supportsTone ||
    supportsSize ||
    supportsData ||
    supportsPosition ||
    component === "Skeleton" ||
    component === "Pagination";
  if (!hasControls)
    return (
      <div className="preview-props preview-props--static">
        <strong>Interactive example</strong>
        <small>This pattern uses its own controls in the preview below.</small>
      </div>
    );
  return (
    <div className="preview-props">
      <div className="preview-props__heading">
        <strong>Preview props</strong>
        <small>Changes update the example live</small>
      </div>
      <div className="preview-props__grid">
        {component === "Button" && (
          <Select
            label="Variant"
            value={value.variant}
            onChange={(event) => onChange("variant", event.target.value)}
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
          </Select>
        )}
        {supportsSize && (
          <Select
            label="Size"
            value={value.size}
            onChange={(event) => onChange("size", event.target.value)}
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </Select>
        )}
        {supportsLabel && (
          <Input
            label="Label text"
            value={value.label}
            onChange={(event) => onChange("label", event.target.value)}
          />
        )}
        {supportsTone && (
          <Select
            label="Tone"
            value={value.tone}
            onChange={(event) => onChange("tone", event.target.value)}
          >
            <option value="success">Success</option>
            <option value="error">Error</option>
            <option value="warning">Warning</option>
          </Select>
        )}
        {supportsData && (
          <Input
            label="Message data"
            value={value.content}
            onChange={(event) => onChange("content", event.target.value)}
          />
        )}
        {supportsPosition && (
          <Select
            label="Position"
            value={value.position}
            onChange={(event) => onChange("position", event.target.value)}
          >
            {positionOptions.map((position) => (
              <option key={position} value={position}>
                {position.replace("-", " ")}
              </option>
            ))}
          </Select>
        )}
        {component === "Progress" && (
          <Slider
            label="Progress value"
            min="0"
            max="100"
            value={value.progress}
            onChange={(event) => onChange("progress", event.target.value)}
          />
        )}
        {component === "Pagination" && (
          <Input
            label="Page count"
            type="number"
            min="2"
            max="9"
            value={value.pages}
            onChange={(event) => onChange("pages", event.target.value)}
          />
        )}
        {supportsDisabled && (
          <Switch
            label="Disabled"
            checked={value.disabled}
            onChange={(event) => onChange("disabled", event.target.checked)}
          />
        )}
        {supportsError && (
          <Switch
            label="Show error"
            checked={value.error}
            onChange={(event) => onChange("error", event.target.checked)}
          />
        )}
        {component === "Skeleton" && (
          <Switch
            label="Animate"
            checked={value.animate}
            onChange={(event) => onChange("animate", event.target.checked)}
          />
        )}
      </div>
    </div>
  );
}

function ComponentPreview({ name, value, onChange, previewProps }) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const { variant, size, tone, label, content, position, disabled, error, progress, animate } =
    previewProps;
  if (name === "Button") {
    return (
      <div className="preview-stack preview-actions">
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          onClick={() => onChange("Action complete")}
        >
          {disabled ? "Disabled action" : `${variant} ${size} action`}
        </Button>
        <small className="preview-caption">
          {value || "Choose values above to test the button."}
        </small>
      </div>
    );
  }
  if (name === "IconButton")
    return (
      <div className="preview-stack preview-actions">
        <IconButton
          label="Favorite component"
          size={size}
          disabled={disabled}
          onClick={() => onChange("Icon action complete")}
        >
          ♡
        </IconButton>
        <small className="preview-caption">{value || "Icon action preview"}</small>
      </div>
    );
  if (name === "ButtonGroup")
    return (
      <ButtonGroup
        label="View mode"
        value={value || "list"}
        onChange={onChange}
        disabled={disabled}
        options={[
          { value: "list", label: "List" },
          { value: "grid", label: "Grid" },
          { value: "detail", label: "Detail" },
        ]}
      />
    );
  if (name === "Menu")
    return (
      <div className="preview-menu">
        <ButtonGroup
          label="Menu selection"
          value={value || "edit"}
          onChange={onChange}
          options={[
            { value: "edit", label: "Edit" },
            { value: "share", label: "Share" },
            { value: "archive", label: "Archive" },
          ]}
        />
        <small>{value ? `${value} selected` : "Select an action"}</small>
      </div>
    );
  if (name === "Dropdown")
    return (
      <Select
        label="Choose a command"
        value={value || "Create"}
        onChange={(event) => onChange(event.target.value)}
      >
        <option>Create</option>
        <option>Duplicate</option>
        <option>Export</option>
      </Select>
    );
  if (name === "Link")
    return (
      <a className="preview-link" href="#catalog" onClick={(event) => event.preventDefault()}>
        Open component reference <span>↗</span>
      </a>
    );
  if (name === "FAB")
    return (
      <button
        className="preview-fab"
        type="button"
        aria-label="Create item"
        onClick={() => onChange("New item created")}
      >
        +
      </button>
    );
  if (name === "Toggle")
    return (
      <Switch
        label="Enable live preview"
        checked={value === "on"}
        onChange={(event) => onChange(event.target.checked ? "on" : "off")}
      />
    );
  if (
    [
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
    ].includes(name)
  ) {
    if (name === "Textarea")
      return (
        <Textarea
          label={label}
          rows="4"
          disabled={disabled}
          error={error ? "Please enter a valid description." : ""}
          helper="A helpful multiline example."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      );
    if (name === "Select")
      return (
        <Select
          label={label}
          value={value || "Engineer"}
          disabled={disabled}
          error={error ? "Choose a supported role." : ""}
          onChange={(event) => onChange(event.target.value)}
        >
          <option>Engineer</option>
          <option>Designer</option>
          <option>Researcher</option>
        </Select>
      );
    if (name === "Checkbox")
      return (
        <Checkbox
          label={label}
          checked={value === "checked"}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked ? "checked" : "")}
        />
      );
    if (name === "Radio")
      return (
        <div className="preview-choices">
          <Radio
            name="preview-choice"
            label={label}
            checked={value === "one"}
            disabled={disabled}
            onChange={() => onChange("one")}
          />
          <Radio
            name="preview-choice"
            label="Alternative"
            checked={value === "two"}
            disabled={disabled}
            onChange={() => onChange("two")}
          />
        </div>
      );
    if (name === "Switch")
      return (
        <Switch
          label={label}
          checked={value === "on"}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked ? "on" : "off")}
        />
      );
    if (name === "Slider")
      return (
        <Slider
          label={label}
          min="0"
          max="100"
          disabled={disabled}
          value={Number(value) || 42}
          onChange={(event) => onChange(event.target.value)}
        />
      );
    if (name === "Rating")
      return (
        <div className="preview-rating" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              type="button"
              key={rating}
              className={rating <= Number(value || 4) ? "is-active" : ""}
              disabled={disabled}
              aria-label={`${rating} stars`}
              onClick={() => onChange(String(rating))}
            >
              ★
            </button>
          ))}
        </div>
      );
    if (name === "File upload")
      return (
        <label className="preview-file-upload">
          <span>↑</span>
          <strong>Drop files here or choose a file</strong>
          <small>PDF, PNG, or JPG up to 10 MB</small>
          <input type="file" disabled={disabled} accept=".pdf,.png,.jpg,.jpeg" />
        </label>
      );
    if (name === "Autocomplete")
      return (
        <AutoSelect
          label={label}
          listId="preview-autocomplete"
          options={["Design systems", "Frontend platform", "Research library"]}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Type to search workspaces"
        />
      );
    return (
      <div className="preview-stack">
        <Input
          type={name === "Date picker" ? "date" : name === "Time picker" ? "time" : "text"}
          label={label}
          value={value}
          disabled={disabled}
          error={error ? "Please enter a valid value." : ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Enter a value"
          helper="This control responds to the props above."
        />
      </div>
    );
  }
  if (name === "Alert")
    return (
      <Alert tone={tone} title={`${tone[0].toUpperCase()}${tone.slice(1)} state`}>
        {content}
      </Alert>
    );
  if (name === "Toast")
    return (
      <div className={`toast-position-demo toast-position-demo--${position}`}>
        <Toast inline message={content} tone={tone} position={position} />
      </div>
    );
  if (name === "Progress")
    return <Progress label="Deployment progress" value={progress} tone={tone} />;
  if (name === "Badge") return <Badge tone={tone}>{tone}</Badge>;
  if (name === "Skeleton")
    return (
      <div className="preview-stack">
        <div className="loading-profile">
          <Skeleton animate={animate} className="skeleton-avatar" />
          <div>
            <Skeleton animate={animate} className="skeleton-line skeleton-line--wide" />
            <Skeleton animate={animate} className="skeleton-line" />
          </div>
        </div>
        <Skeleton animate={animate} className="skeleton-chart" />
      </div>
    );
  if (name === "Spinner")
    return (
      <div className="preview-spinner-wrap">
        <span className="preview-spinner" aria-label="Loading" />
        <small>Syncing workspace…</small>
      </div>
    );
  if (name === "Tooltip")
    return (
      <div className="preview-tooltip-stage">
        <Tooltip content={content}>i</Tooltip>
        <span>Hover or focus the help control</span>
      </div>
    );
  if (name === "Empty state") {
    return (
      <div className="preview-empty">
        <span>◇</span>
        <strong>No saved views yet</strong>
        <p>Create a view to keep your preferred filters and columns together.</p>
        <Button size="sm">Create view</Button>
      </div>
    );
  }
  if (name === "Popover")
    return (
      <Popover trigger="Open popover" position={position} tone={tone}>
        <strong>{label || "Quick details"}</strong>
        <p>{content}</p>
        <Button size="sm" onClick={() => onChange("Popover action complete")}>
          Apply
        </Button>
      </Popover>
    );
  if (name === "Modal")
    return (
      <div className="preview-overlay-trigger">
        <Button onClick={() => setOverlayOpen(true)}>Open modal</Button>
        <Modal
          open={overlayOpen}
          onClose={() => setOverlayOpen(false)}
          title={label || "Review changes"}
          position={position}
          size={size}
          footer={
            <>
              <Button variant="secondary" onClick={() => setOverlayOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOverlayOpen(false)}>Confirm</Button>
            </>
          }
        >
          <p>{content}</p>
        </Modal>
      </div>
    );
  if (name === "Dialog")
    return (
      <div className="preview-overlay-trigger">
        <Button variant="secondary" onClick={() => setOverlayOpen(true)}>
          Open decision dialog
        </Button>
        <Dialog
          open={overlayOpen}
          onClose={() => setOverlayOpen(false)}
          title={label || "Discard changes?"}
        >
          <p>{content}</p>
          <div className="preview-inline preview-dialog-actions">
            <Button variant="secondary" onClick={() => setOverlayOpen(false)}>
              Keep editing
            </Button>
            <Button onClick={() => setOverlayOpen(false)}>Discard</Button>
          </div>
        </Dialog>
      </div>
    );
  if (name === "Drawer")
    return (
      <div className="preview-overlay-trigger">
        <Button variant="secondary" onClick={() => setOverlayOpen(true)}>
          Open {position} drawer
        </Button>
        <Drawer
          open={overlayOpen}
          onClose={() => setOverlayOpen(false)}
          title={label || "Workspace settings"}
          position={position}
          size={size}
          footer={<Button onClick={() => setOverlayOpen(false)}>Save changes</Button>}
        >
          <Input label="Workspace title" defaultValue={content} />
          <Alert tone="success" title="Autosave ready">
            Updates are saved to the current workspace.
          </Alert>
        </Drawer>
      </div>
    );
  if (name === "Toolbar")
    return (
      <div className="preview-toolbar">
        <ButtonGroup
          label="Formatting"
          value={value || "bold"}
          onChange={onChange}
          options={[
            { value: "bold", label: "B" },
            { value: "italic", label: "I" },
            { value: "underline", label: "U" },
          ]}
        />
        <Divider />
        <Button size="sm" variant="secondary">
          Share
        </Button>
      </div>
    );
  if (name === "Tabs")
    return (
      <div className="preview-stack preview-wide">
        <Tabs
          label="Navigation example"
          value={value || "one"}
          onChange={onChange}
          items={[
            { value: "one", label: "Overview" },
            { value: "two", label: "Members" },
            { value: "three", label: "Settings" },
          ]}
        />
        <Card className="preview-tab-panel">
          <strong>
            {value === "two" ? "Members" : value === "three" ? "Settings" : "Overview"}
          </strong>
          <p>The selected tab controls this connected content panel.</p>
        </Card>
      </div>
    );
  if (name === "Breadcrumb")
    return <Breadcrumbs items={["Workspace", "Components", "Navigation", label || "Tabs"]} />;
  if (name === "Pagination")
    return (
      <Pagination
        count={Math.max(2, Math.min(9, Number(previewProps.pages) || 5))}
        page={Number(value) || 1}
        onPageChange={(page) => onChange(String(page))}
      />
    );
  if (name === "Stepper")
    return (
      <ol className="preview-stepper">
        {["Details", "Permissions", "Review"].map((step, index) => (
          <li className={index <= Number(value || 0) ? "is-complete" : ""} key={step}>
            <button type="button" onClick={() => onChange(String(index))}>
              {index + 1}
            </button>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    );
  if (name === "Navbar")
    return (
      <nav className="preview-navbar" aria-label="Product navigation">
        <strong>Siddha</strong>
        {["Overview", "Library", "Account"].map((item) => (
          <button
            type="button"
            key={item}
            className={(value || "Overview") === item ? "is-active" : ""}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    );
  if (name === "Sidebar")
    return (
      <div className="preview-sidebar">
        <span>Workspace</span>
        {["Overview", "Projects", "Team", "Settings"].map((item) => (
          <button
            type="button"
            key={item}
            className={(value || "Overview") === item ? "is-active" : ""}
            onClick={() => onChange(item)}
          >
            <i />
            {item}
          </button>
        ))}
      </div>
    );
  if (name === "Bottom navigation")
    return (
      <nav className="preview-bottom-nav" aria-label="Mobile navigation">
        {[
          ["⌂", "Home"],
          ["▦", "Library"],
          ["＋", "Create"],
          ["○", "Profile"],
        ].map(([icon, item]) => (
          <button
            type="button"
            key={item}
            className={(value || "Home") === item ? "is-active" : ""}
            onClick={() => onChange(item)}
          >
            <span>{icon}</span>
            {item}
          </button>
        ))}
      </nav>
    );
  if (
    [
      "Table",
      "List",
      "Card",
      "Avatar",
      "Chip",
      "Accordion",
      "Divider",
      "Timeline",
      "Stat",
    ].includes(name)
  ) {
    if (name === "Avatar") return <Avatar name="Mina Kim" size={size} />;
    if (name === "Table")
      return (
        <DataTable
          rowKey="name"
          columns={[
            { key: "name", label: "Component" },
            { key: "status", label: "Status" },
          ]}
          rows={[
            { name: "Button", status: "Ready" },
            { name: "Popover", status: "Ready" },
          ]}
        />
      );
    if (name === "List")
      return (
        <ul className="preview-list">
          {["Components", "Design tokens", "Documentation"].map((item) => (
            <li key={item}>
              <span>{item}</span>
              <button type="button" onClick={() => onChange(item)} aria-label={`Open ${item}`}>
                →
              </button>
            </li>
          ))}
        </ul>
      );
    if (name === "Card")
      return (
        <Card className="preview-card-unique">
          <Badge tone="violet">Card</Badge>
          <h3>Self-contained surface</h3>
          <p>Group one related task, its context, and its primary action.</p>
          <Button size="sm" onClick={() => onChange("Card action")}>
            Open details
          </Button>
        </Card>
      );
    if (name === "Chip")
      return (
        <div className="preview-chips">
          {["React", "Accessible", "Responsive"].map((chip) => (
            <button
              type="button"
              key={chip}
              className={(value || "React") === chip ? "is-active" : ""}
              onClick={() => onChange(chip)}
            >
              {chip} <span>×</span>
            </button>
          ))}
        </div>
      );
    if (name === "Divider")
      return (
        <div className="preview-divider-sample">
          <span>Account details</span>
          <Divider label="or continue with" />
          <span>Security settings</span>
        </div>
      );
    if (name === "Timeline")
      return (
        <ol className="preview-timeline">
          {["Created", "Reviewed", "Published"].map((event, index) => (
            <li className={index < 2 ? "is-complete" : ""} key={event}>
              <span>{index + 1}</span>
              <div>
                <strong>{event}</strong>
                <small>
                  {index === 0 ? "Today, 09:12" : index === 1 ? "Today, 10:05" : "Pending"}
                </small>
              </div>
            </li>
          ))}
        </ol>
      );
    if (name === "Stat")
      return (
        <div className="preview-stat">
          <span>Active components</span>
          <strong>49</strong>
          <Badge tone="success">+12% this release</Badge>
        </div>
      );
    return (
      <Card className="preview-data-card">
        <div className="preview-profile">
          <Avatar name="Mina Kim" />
          <div>
            <strong>Mina Kim</strong>
            <small>Frontend engineer</small>
          </div>
          <Badge tone="success">Active</Badge>
        </div>
        <Divider label="Recent activity" />
        <Accordion
          items={[
            {
              title: "Component architecture",
              body: "Reusable primitives, predictable props, and token-driven styling.",
            },
            {
              title: "Accessibility review",
              body: "Keyboard, focus, labels, and reduced-motion behavior verified.",
            },
          ]}
        />
      </Card>
    );
  }
  return (
    <div className="surface-preview">
      <Card>
        <Badge tone="violet">{name}</Badge>
        <h3>Focused surface</h3>
        <p>Compose content, actions, and feedback with the shared token system.</p>
        <Button size="sm">Open preview</Button>
      </Card>
    </div>
  );
}

function Catalog({ active, onSelect, onOpenDocs }) {
  const selected =
    active === "overview"
      ? componentCatalog.flatMap((group) => group.slice(1))
      : (
          componentCatalog.find(
            ([group]) =>
              group.toLowerCase() ===
              componentGroups.find((item) => item.id === active)?.label.toLowerCase(),
          ) || componentCatalog[0]
        ).slice(1);
  const name = componentGroups.find((group) => group.id === active)?.label || "Components";
  return (
    <section className="catalog-section" id="catalog">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Component catalog</span>
          <h2>
            Everything you need.
            <br />
            <em>Nothing you don’t.</em>
          </h2>
        </div>
        <p>
          A broad component surface inspired by the best patterns in Material and Chakra UI, built
          as a focused custom system.
        </p>
      </div>
      <div className="catalog-layout">
        <div className="catalog-filter">
          <ButtonGroup
            label="Component category"
            value={active}
            onChange={onSelect}
            options={[
              { value: "overview", label: "All components" },
              ...componentGroups
                .filter((item) => item.id !== "overview")
                .map((item) => ({ value: item.id, label: item.label })),
            ]}
          />
        </div>
        <div className="catalog-meta">
          <span>{name}</span>
          <small>{selected.length} patterns shown</small>
        </div>
        <div className="catalog-grid">
          {selected.map((item, index) => {
            const group =
              componentCatalog.find((entry) => entry.includes(item))?.[0] || "Components";
            return (
              <button
                className="component-tile"
                key={`${item}-${index}`}
                type="button"
                onClick={() => onOpenDocs(item, group)}
              >
                <span className={`tile-icon tile-icon--${index % 6}`}>
                  {["◎", "⌘", "≡", "◇", "↗", "⊞"][index % 6]}
                </span>
                <strong>{item}</strong>
                <small>Code · Usage · Example</small>
                <span className="tile-arrow">↗</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="principles-section" id="principles">
      <div className="principles-grid">
        <div>
          <span className="section-kicker">Built on better defaults</span>
          <h2>
            Crafted for the
            <br />
            <em>long run.</em>
          </h2>
          <p>
            Every component starts with accessibility, security, performance, and
            maintainability—not as afterthoughts, but as foundations.
          </p>
        </div>
        <div className="principle-list">
          {[
            [
              "01",
              "Accessible by design",
              "Semantic HTML, visible focus, keyboard interactions, descriptive states, and reduced-motion support.",
            ],
            [
              "02",
              "Token-led customization",
              "Change brand color, spacing, type, radius, and density from one predictable theme contract.",
            ],
            [
              "03",
              "Secure composition",
              "React-rendered content, typed-looking boundaries, no HTML injection, and no commerce or payment surface.",
            ],
            [
              "04",
              "Built to scale",
              "Small composable primitives, stable props, isolated styles, and responsive behavior from mobile to desktop.",
            ],
          ].map(([number, title, body]) => (
            <article key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedComponent, setSelectedComponent] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = componentCatalog
    .flatMap(([group, ...items]) => items.map((item) => ({ group, item })))
    .filter(({ item }) => item.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 8);
  const selectCategory = (category) => {
    setActive(category);
    setSelectedComponent(null);
    window.setTimeout(
      () => document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" }),
      0,
    );
  };
  const openDocumentation = (item, group) => {
    setSelectedComponent({ item, group });
    window.setTimeout(
      () =>
        document.querySelector("#component-documentation")?.scrollIntoView({ behavior: "smooth" }),
      0,
    );
  };

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
        onToggleMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <Sidebar
        active={active}
        onSelect={selectCategory}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
      <main id="main-content">
        <Hero />
        <div className="section-shell">
          <Playground notify={setToast} />
          <Catalog active={active} onSelect={selectCategory} onOpenDocs={openDocumentation} />
          <ComponentDocumentation
            key={selectedComponent?.item || "empty-docs"}
            component={selectedComponent?.item}
            group={selectedComponent?.group}
            onClose={() => {
              setSelectedComponent(null);
              window.setTimeout(
                () => document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" }),
                0,
              );
            }}
            notify={setToast}
          />
        </div>
        <Principles />
        <section className="final-cta section-shell">
          <div>
            <Badge tone="violet">Designed for React</Badge>
            <h2>
              A better starting point
              <br />
              for your next interface.
            </h2>
            <p>
              Explore the primitives, make them your own, and build something unmistakably yours.
            </p>
          </div>
          <Button
            onClick={() =>
              document.querySelector("#playground")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Start exploring <span>→</span>
          </Button>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <Brand />
        <p>Thoughtful defaults for ambitious products.</p>
        <span>Siddha UI · 2026</span>
      </footer>
      <Dialog open={searchOpen} title="Find a component" onClose={() => setSearchOpen(false)}>
        <Input
          className="search-dialog-input"
          autoFocus
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search the component catalog..."
        />
        <div className="search-results">
          {results.map(({ group, item }) => (
            <button
              key={`${group}-${item}`}
              onClick={() => {
                setSearchOpen(false);
                openDocumentation(item, group);
              }}
            >
              <span>{item}</span>
              <Badge>{group}</Badge>
            </button>
          ))}
        </div>
        {!results.length && (
          <p className="no-results">No components found. Try “button”, “table”, or “form”.</p>
        )}
      </Dialog>
      <Toast message={toast} />
    </div>
  );
}
