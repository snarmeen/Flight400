import React, { useState } from 'react';
import {
  Header,
  HeaderName,
  Content,
  Grid,
  Column,
  Tile,
  Select,
  SelectItem,
  TextInput,
  DatePicker,
  DatePickerInput,
  ComboBox,
  NumberInput,
  Tag,
  Button,
  InlineNotification,
} from '@carbon/react';
import { Plane, Renew, User, List } from '@carbon/icons-react';

// ── Static data sourced from FLIGHT400 tables ────────────────────────────────

const AIRLINES = [
  { id: 'AMA', label: 'American (AMA)' },
  { id: 'CON', label: 'Continental (CON)' },
  { id: 'DLT', label: 'Delta (DLT)' },
  { id: 'NWA', label: 'Northwest (NWA)' },
  { id: 'TWA', label: 'Transworld (TWA)' },
  { id: 'UNI', label: 'United (UNI)' },
];

const CITIES = [
  'Albany','Albuquerque','Anchorage','Atlanta','Atlantic City','Baltimore',
  'Billings','Birmingham','Bismarck','Boise','Boston','Bozeman','Brownsville',
  'Buffalo','Burlington','Charlotte','Chicago','Cincinnati','Cleveland',
  'Columbus','Dallas','Denver','Des Moines','Detroit','Eugene','Fairbanks',
  'Flagstaff','Grand Rapids','Greensboro','Hartford','Honolulu','Houston',
  'Huntsville','Indianapolis','Jacksonville','Kansas City','Knoxville',
  'Lexington','Lincoln','Little Rock','Los Angeles','Louisville','Madison',
  'Mason City','Memphis','Mexico City','Miami','Milwaukee','Minneapolis',
  'Moline','Montgomery','Montreal','Nashville','Newark','Norfolk',
  'Oklahoma City','Omaha','Orlando','Philadelphia','Phoenix','Pittsburgh',
  'Portland','Providence','Pueblo','Raleigh','Rapid City','Richmond',
  'Rochester, MN','Sacramento','Salt Lake City','San Antonio','San Diego',
  'San Jose','Savannah','Scranton','Seattle','Sioux Falls','Spokane',
  'St. Louis','St. Petersburg','Syracuse','Tacoma','Toronto','Trenton',
  'Tucson','Tulsa','Vancouver','Washington DC','Wichita','Winnipeg',
];

const CUSTOMERS = [
  'Aaronson, Linda','Aaronson, Lynn','Aasgaard, Blanche','Aasgaard, Cheryl',
  'Aasgaard, Davey','Abate, Willie','Ackee, Deloris','Ackee, Trish',
  'Ackerman, Carmel','Ackerman, Georgiana','Ackerman, Maidena',
  'Ackerson, Chika','Ackerson, Vicky','Acuff, Bernice','Acuff, Gwendolyn',
  'Acuff, Tammy','Adamson, Dillon','Adamson, Herbert','Adamson, Ruth',
  'Addleman, Elvin','Addleman, Wilfrid','Adney, Hazel','Adney, Scott',
  'Adrian, Sophia','Agan, Laquadia','Agan, Tracy','Ague, Evie','Ague, Lauren',
  'Aguilar, Aubrey','Ahrens, Douglas','Ahrens, Ellen','Ahrens, Gonzalo',
  'Ahrens, Kenneth','Ahuja, Tracee','Aitken, Patti','Akan, Alan',
  'Akin, Allan','Akin, Lela','Akin, Luther','Akin, Milt',
];

const FLIGHTS = [
  { id: '1',       label: '1 – Rapid City → Newark (UNI)' },
  { id: '2',       label: '2 – Minneapolis → Atlanta (NWA)' },
  { id: '1100001', label: '1100001 – Albany → Albuquerque (AMA)' },
  { id: '1100007', label: '1100007 – Omaha → Rochester, MN (AMA)' },
  { id: '1100026', label: '1100026 – Knoxville → Mexico City (DLT)' },
  { id: '1100045', label: '1100045 – Cleveland → Detroit (NWA)' },
  { id: '1100051', label: '1100051 – Scranton → Winnipeg (CON)' },
  { id: '1100064', label: '1100064 – Albany → Anchorage (AMA)' },
  { id: '1100070', label: '1100070 – Omaha → Sacramento (AMA)' },
  { id: '1100089', label: '1100089 – Knoxville → Miami (DLT)' },
  { id: '1100108', label: '1100108 – Cleveland → Eugene (NWA)' },
  { id: '1100114', label: '1100114 – Seattle → Albany (NWA)' },
  { id: '1100127', label: '1100127 – Albany → Atlanta (AMA)' },
  { id: '1100133', label: '1100133 – Omaha → Salt Lake City (AMA)' },
  { id: '1100152', label: '1100152 – Knoxville → Milwaukee (DLT)' },
];

const CLASS_OPTIONS = [
  { id: 'F', label: 'First' },
  { id: 'B', label: 'Business' },
  { id: 'E', label: 'Economy' },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

const TICKET_PRICE  = 285.50;
const TAX_RATE      = 0.075;

function calcTotals(tickets) {
  const price = TICKET_PRICE * tickets;
  const tax   = price * TAX_RATE;
  return {
    price: price.toFixed(2),
    tax:   tax.toFixed(2),
    total: (price + tax).toFixed(2),
  };
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function App() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = `${now.getMonth() + 1}/${now.getDate()}/${String(now.getFullYear()).slice(-2)}`;

  const [airline,    setAirline]    = useState('');
  const [flight,     setFlight]     = useState(null);
  const [dateOfFlight, setDateOfFlight] = useState('');
  const [customer,   setCustomer]   = useState(null);
  const [fromCity,   setFromCity]   = useState(null);
  const [toCity,     setToCity]     = useState(null);
  const [serviceClass, setServiceClass] = useState('');
  const [tickets,    setTickets]    = useState(1);
  const [submitted,  setSubmitted]  = useState(false);
  const [errors,     setErrors]     = useState({});

  const totals = calcTotals(tickets || 1);

  const selectedFlight = FLIGHTS.find(f => f.id === flight?.id);
  const departTime = selectedFlight
    ? (selectedFlight.id === '1' ? '01:00 PM' : selectedFlight.id === '2' ? '04:00 PM' : '07:05 AM')
    : '';
  const arriveTime = selectedFlight
    ? (selectedFlight.id === '1' ? '05:00 PM' : selectedFlight.id === '2' ? '05:00 PM' : '09:05 AM')
    : '';

  function validate() {
    const e = {};
    if (!airline)           e.airline      = 'Airline is required';
    if (!flight)            e.flight       = 'Flight is required';
    if (!dateOfFlight)      e.dateOfFlight = 'Date of Flight is required';
    if (!customer)          e.customer     = 'Customer is required';
    if (!fromCity)          e.fromCity     = 'From City is required';
    if (!toCity)            e.toCity       = 'To City is required';
    if (!serviceClass)      e.serviceClass = 'Class of Service is required';
    if (!tickets || tickets < 1) e.tickets = 'At least 1 ticket required';
    return e;
  }

  function handleReserve() {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  }

  function handleRefresh() {
    setAirline(''); setFlight(null); setDateOfFlight('');
    setCustomer(null); setFromCity(null); setToCity(null);
    setServiceClass(''); setTickets(1);
    setSubmitted(false); setErrors({});
  }

  return (
    <>
      {/* ── Top bar ── */}
      <Header aria-label="Flights Reservation System">
        <HeaderName prefix="✈">
          Flights Reservation System
        </HeaderName>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center',
                      gap: '1rem', paddingRight: '1rem',
                      fontSize: '0.75rem', color: 'var(--cds-text-secondary)' }}>
          <span>{timeStr}</span>
          <span>{dateStr}</span>
          <span style={{ fontWeight: 600 }}>SHOCXIBM</span>
        </div>
      </Header>

      <Content style={{ paddingTop: '3rem', minHeight: '100vh',
                        background: 'var(--cds-background)' }}>

        {/* ── Subtitle bar ── */}
        <div style={{ padding: '0.75rem 1rem', marginBottom: '1rem',
                      background: 'var(--cds-layer-01)',
                      borderBottom: '1px solid var(--cds-border-subtle-01)',
                      display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--cds-text-secondary)' }}>
            Type choices, then press
          </span>
          <Button size="sm" onClick={handleReserve} renderIcon={Plane}>
            F10 – Make Reservation
          </Button>
          <Button size="sm" kind="ghost" onClick={handleRefresh} renderIcon={Renew}>
            F2 – Refresh
          </Button>
        </div>

        {submitted && (
          <div style={{ padding: '0 1rem', marginBottom: '1rem' }}>
            <InlineNotification
              kind="success"
              title="Reservation Created"
              subtitle={`Order placed for ${customer?.label} — Flight ${flight?.id} on ${dateOfFlight}.`}
              onCloseButtonClick={() => setSubmitted(false)}
            />
          </div>
        )}

        <Grid style={{ padding: '0 1rem' }}>

          {/* ══════════════════════════════════════
              LEFT PANEL — Flight Information
          ══════════════════════════════════════ */}
          <Column lg={8} md={4} sm={4}>
            <Tile style={{ padding: '1.25rem', marginBottom: '1rem',
                           background: 'var(--cds-layer-01)',
                           border: '1px solid var(--cds-border-subtle-01)' }}>

              <h4 style={{ margin: '0 0 1rem',
                           color: 'var(--cds-text-primary)',
                           borderBottom: '1px solid var(--cds-border-subtle-01)',
                           paddingBottom: '0.5rem',
                           textTransform: 'uppercase',
                           letterSpacing: '0.05em',
                           fontSize: '0.875rem' }}>
                Flight Information
              </h4>

              {/* Airline + Flight */}
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <Select
                    id="airline"
                    labelText="Airline"
                    value={airline}
                    onChange={e => setAirline(e.target.value)}
                    invalid={!!errors.airline}
                    invalidText={errors.airline}
                  >
                    <SelectItem value="" text="Select airline…" />
                    {AIRLINES.map(a => (
                      <SelectItem key={a.id} value={a.id} text={a.label} />
                    ))}
                  </Select>
                </div>
                <div style={{ flex: 1 }}>
                  <ComboBox
                    id="flight"
                    titleText="Flight"
                    placeholder="Search flight…"
                    items={FLIGHTS}
                    itemToString={f => f ? f.label : ''}
                    selectedItem={flight}
                    onChange={({ selectedItem }) => setFlight(selectedItem)}
                    invalid={!!errors.flight}
                    invalidText={errors.flight}
                  />
                </div>
              </div>

              {/* Date of Flight */}
              <div style={{ marginBottom: '1rem' }}>
                <DatePicker
                  datePickerType="single"
                  dateFormat="m/d/Y"
                  value={dateOfFlight}
                  onChange={([date]) => {
                    if (date) {
                      const m = date.getMonth() + 1;
                      const d = date.getDate();
                      const y = date.getFullYear();
                      setDateOfFlight(`${m}/${d}/${y}`);
                    }
                  }}
                >
                  <DatePickerInput
                    id="dateOfFlight"
                    labelText="Date of Flight"
                    placeholder="mm/dd/yyyy"
                    invalid={!!errors.dateOfFlight}
                    invalidText={errors.dateOfFlight}
                  />
                </DatePicker>
              </div>

              {/* From City */}
              <div style={{ marginBottom: '1rem' }}>
                <ComboBox
                  id="fromCity"
                  titleText="From City"
                  placeholder="Select or type city…"
                  items={CITIES.map(c => ({ id: c, label: c }))}
                  itemToString={c => c ? c.label : ''}
                  selectedItem={fromCity}
                  onChange={({ selectedItem }) => setFromCity(selectedItem)}
                  invalid={!!errors.fromCity}
                  invalidText={errors.fromCity}
                />
              </div>

              {/* Depart Time (read-only) */}
              <div style={{ marginBottom: '1rem' }}>
                <TextInput
                  id="departTime"
                  labelText="Depart Time"
                  value={departTime}
                  readOnly
                  placeholder="Auto-filled from flight"
                />
              </div>

              {/* To City */}
              <div style={{ marginBottom: '1rem' }}>
                <ComboBox
                  id="toCity"
                  titleText="To City"
                  placeholder="Select or type city…"
                  items={CITIES.map(c => ({ id: c, label: c }))}
                  itemToString={c => c ? c.label : ''}
                  selectedItem={toCity}
                  onChange={({ selectedItem }) => setToCity(selectedItem)}
                  invalid={!!errors.toCity}
                  invalidText={errors.toCity}
                />
              </div>

              {/* Arrival Time (read-only) */}
              <div>
                <TextInput
                  id="arrivalTime"
                  labelText="Arrival Time"
                  value={arriveTime}
                  readOnly
                  placeholder="Auto-filled from flight"
                />
              </div>
            </Tile>
          </Column>

          {/* ══════════════════════════════════════
              RIGHT PANEL — Ticket Order Information
          ══════════════════════════════════════ */}
          <Column lg={8} md={4} sm={4}>
            <Tile style={{ padding: '1.25rem', marginBottom: '1rem',
                           background: 'var(--cds-layer-01)',
                           border: '1px solid var(--cds-border-subtle-01)' }}>

              <h4 style={{ margin: '0 0 1rem',
                           color: 'var(--cds-text-primary)',
                           borderBottom: '1px solid var(--cds-border-subtle-01)',
                           paddingBottom: '0.5rem',
                           textTransform: 'uppercase',
                           letterSpacing: '0.05em',
                           fontSize: '0.875rem' }}>
                Ticket Order Information
              </h4>

              {/* Order Number */}
              <div style={{ display: 'flex', alignItems: 'center',
                            gap: '0.75rem', marginBottom: '1rem' }}>
                <TextInput
                  id="orderNumber"
                  labelText="Order Number"
                  value=""
                  readOnly
                  placeholder="Auto-assigned"
                  style={{ flex: 1 }}
                />
                <Tag type="cyan" style={{ marginTop: '1.5rem', height: '2rem' }}>
                  PENDING
                </Tag>
              </div>

              {/* Customer */}
              <div style={{ marginBottom: '1rem' }}>
                <ComboBox
                  id="customer"
                  titleText="Customer"
                  placeholder="Search customer…"
                  items={CUSTOMERS.map(c => ({ id: c, label: c }))}
                  itemToString={c => c ? c.label : ''}
                  selectedItem={customer}
                  onChange={({ selectedItem }) => setCustomer(selectedItem)}
                  invalid={!!errors.customer}
                  invalidText={errors.customer}
                  renderIcon={User}
                />
              </div>

              {/* Class of Service */}
              <div style={{ marginBottom: '1rem' }}>
                <Select
                  id="serviceClass"
                  labelText="Class of Service"
                  value={serviceClass}
                  onChange={e => setServiceClass(e.target.value)}
                  invalid={!!errors.serviceClass}
                  invalidText={errors.serviceClass}
                >
                  <SelectItem value="" text="Select class…" />
                  {CLASS_OPTIONS.map(c => (
                    <SelectItem key={c.id} value={c.id} text={c.label} />
                  ))}
                </Select>
              </div>

              {/* Number of Tickets */}
              <div style={{ marginBottom: '1.25rem' }}>
                <NumberInput
                  id="tickets"
                  label="Number of Tickets"
                  value={tickets}
                  min={1}
                  max={99}
                  onChange={(e, { value }) => setTickets(value)}
                  invalid={!!errors.tickets}
                  invalidText={errors.tickets}
                />
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--cds-border-subtle-01)', margin: '1rem 0' }} />

              {/* Pricing summary */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr',
                            gap: '0.75rem' }}>
                <TextInput
                  id="price"
                  labelText="Price $"
                  value={`$${totals.price}`}
                  readOnly
                />
                <TextInput
                  id="tax"
                  labelText="Tax $"
                  value={`$${totals.tax}`}
                  readOnly
                />
                <div style={{ gridColumn: '1 / -1' }}>
                  <TextInput
                    id="totalDue"
                    labelText="Total Due w/ Tax $"
                    value={`$${totals.total}`}
                    readOnly
                  />
                </div>
              </div>

            </Tile>
          </Column>

        </Grid>

        {/* ── Function key bar ── */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
                      padding: '0.75rem 1rem',
                      borderTop: '1px solid var(--cds-border-subtle-01)',
                      background: 'var(--cds-layer-01)',
                      fontSize: '0.75rem', color: 'var(--cds-text-secondary)' }}>
          <Button size="sm" kind="ghost" onClick={handleRefresh} renderIcon={Renew}>
            F2 Refresh
          </Button>
          <Button size="sm" kind="ghost"
            onClick={() => setFromCity(null)} renderIcon={List}>
            F4 FROM Cities
          </Button>
          <Button size="sm" kind="ghost"
            onClick={() => setToCity(null)} renderIcon={List}>
            F5 TO Cities
          </Button>
          <Button size="sm" kind="ghost"
            onClick={() => setFlight(null)} renderIcon={Plane}>
            F6 Flights
          </Button>
          <Button size="sm" kind="ghost"
            onClick={() => setCustomer(null)} renderIcon={User}>
            F7 Customers
          </Button>
        </div>

      </Content>
    </>
  );
}
