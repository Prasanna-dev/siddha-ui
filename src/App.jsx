import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Alert,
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
  IconButton,
  Input,
  MultiSelect,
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
            <SvgIcon name="grid" size={16} /> View all 52
          </Button>
        </div>
        <div className="hero-facts">
          <span>
            <strong>52</strong> UI patterns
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
    disabled: false,
    error: false,
    progress: 68,
    animate: true,
  });
  const updatePreviewProp = (key, value) =>
    setPreviewProps((current) => ({ ...current, [key]: value }));
  if (!component) return null;
  const documentation = getComponentDocumentation(component, group);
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
        <code>npm install siddha-ui-react</code>
        <p>
          Install Siddha UI alongside React 18 or newer, then import the components and shared
          stylesheet from the package.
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
  ].includes(component);
  const supportsError = [
    "Input",
    "Textarea",
    "Select",
    "Autocomplete",
    "Date picker",
    "Time picker",
  ].includes(component);
  const supportsTone = ["Alert", "Toast", "Progress", "Badge"].includes(component);
  const supportsSize = ["Button", "IconButton", "Avatar"].includes(component);
  const hasControls =
    component === "Button" ||
    component === "IconButton" ||
    component === "ButtonGroup" ||
    supportsDisabled ||
    supportsLabel ||
    supportsError ||
    supportsTone ||
    supportsSize ||
    component === "Skeleton";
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
        {component === "Progress" && (
          <Slider
            label="Progress value"
            min="0"
            max="100"
            value={value.progress}
            onChange={(event) => onChange("progress", event.target.value)}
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
  const { variant, size, tone, label, disabled, error, progress, animate } = previewProps;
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
  if (["Menu", "Dropdown", "Link", "FAB", "Toggle"].includes(name))
    return (
      <div className="preview-stack preview-actions">
        <Button size="md">Open {name.toLowerCase()}</Button>
        <small className="preview-caption">Use the pattern controls below for interaction.</small>
      </div>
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
        Your component update is available to the team.
      </Alert>
    );
  if (name === "Toast")
    return (
      <div className={`inline-toast inline-toast--${tone}`}>
        <span>{tone === "success" ? "✓" : "!"}</span>
        {tone} message preview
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
  if (["Spinner", "Tooltip", "Empty state"].includes(name)) {
    return (
      <div className="preview-stack">
        <Alert tone="info" title={name}>
          This pattern is shown with the shared Siddha primitives.
        </Alert>
        <div className="preview-inline">
          <Badge>Preview</Badge>
          <Tooltip content={`${name} guidance`}>?</Tooltip>
        </div>
      </div>
    );
  }
  if (
    [
      "Tabs",
      "Breadcrumb",
      "Pagination",
      "Stepper",
      "Drawer",
      "Navbar",
      "Sidebar",
      "Bottom navigation",
    ].includes(name)
  ) {
    return (
      <div className="preview-stack preview-wide">
        <Breadcrumbs items={["Workspace", "Library", name]} />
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
        <ButtonGroup
          label="Pages"
          value={value || 1}
          onChange={onChange}
          options={[1, 2, 3].map((number) => ({ value: number, label: String(number) }))}
        />
      </div>
    );
  }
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
