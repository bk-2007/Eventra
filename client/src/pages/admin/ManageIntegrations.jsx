import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import { Plus, Trash2, Play, Check, Copy, ExternalLink, Settings, Activity, BookOpen, AlertCircle } from 'lucide-react';

const ManageIntegrations = () => {
  const { user } = useAuth();
  const [webhooks, setWebhooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Modal / Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    eventTypes: ['event.created', 'registration.created', 'attendance.updated', 'forgot.password'],
    isActive: true
  });
  
  // Test states
  const [testingWebhookId, setTestingWebhookId] = useState(null);
  const [testResult, setTestResult] = useState({ success: null, message: '' });

  // Documentation / Mock Data tabs
  const [activeDocTab, setActiveDocTab] = useState('registration.created');
  const [copiedText, setCopiedText] = useState('');

  const mockPayloads = {
    'event.created': {
      event: 'event.created',
      timestamp: new Date().toISOString(),
      data: {
        _id: '64b0f3e8f1d8c72834b2210a',
        title: 'National Level Hackathon 2026',
        description: 'A 24-hour intense coding hackathon for college students across the state.',
        category: 'technical',
        type: 'Team',
        date: '2026-08-15T09:00:00.000Z',
        venue: 'Main Seminar Hall, block A',
        maxParticipants: 100,
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d'
      }
    },
    'registration.created': {
      event: 'registration.created',
      timestamp: new Date().toISOString(),
      data: {
        registrationId: '64b0f5bcf1d8c72834b22115',
        isTeam: true,
        teamName: 'Team Antigravity',
        teamMembers: [
          { name: 'Alice Smith', email: 'alice@college.edu', rollNumber: 'CS023' },
          { name: 'Bob Johnson', email: 'bob@college.edu', rollNumber: 'CS045' }
        ],
        phone: '+15550199',
        student: {
          name: 'Alice Smith',
          email: 'alice@college.edu',
          rollNumber: 'CS023'
        },
        event: {
          title: 'National Level Hackathon 2026',
          category: 'technical',
          type: 'Team',
          date: '2026-08-15T09:00:00.000Z',
          venue: 'Main Seminar Hall, block A'
        }
      }
    },
    'attendance.updated': {
      event: 'attendance.updated',
      timestamp: new Date().toISOString(),
      data: {
        registrationId: '64b0f5bcf1d8c72834b22115',
        attendanceStatus: 'present',
        student: {
          name: 'Alice Smith',
          email: 'alice@college.edu',
          rollNumber: 'CS023'
        },
        event: {
          title: 'National Level Hackathon 2026',
          category: 'technical'
        }
      }
    },
    'forgot.password': {
      event: 'forgot.password',
      timestamp: new Date().toISOString(),
      data: {
        email: 'student@college.edu',
        name: 'John Doe',
        otp: '582914'
      }
    }
  };

  const fetchWebhooks = async () => {
    try {
      const response = await API.get('/api/webhooks');
      setWebhooks(response.data);
    } catch (err) {
      setError('Failed to fetch webhook integrations.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWebhooks();
  }, []);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(JSON.stringify(text, null, 2));
    setCopiedText(key);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleToggleEvent = (type) => {
    const current = [...formData.eventTypes];
    if (current.includes(type)) {
      setFormData({ ...formData, eventTypes: current.filter(t => t !== type) });
    } else {
      setFormData({ ...formData, eventTypes: [...current, type] });
    }
  };

  const handleToggleWebhookStatus = async (webhook) => {
    try {
      const response = await API.put(`/api/webhooks/${webhook._id}`, {
        isActive: !webhook.isActive
      });
      setWebhooks(webhooks.map(w => w._id === webhook._id ? response.data : w));
      setSuccess(`Integration "${webhook.name}" ${!webhook.isActive ? 'enabled' : 'disabled'} successfully.`);
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError('Failed to toggle webhook state.');
      setTimeout(() => setError(''), 4000);
    }
  };

  const handleTestWebhook = async (webhook) => {
    setTestingWebhookId(webhook._id);
    setTestResult({ success: null, message: '' });
    try {
      const response = await API.post('/api/webhooks/test', { url: webhook.url });
      setTestResult({ success: true, message: response.data.message });
      setSuccess('Test payload delivered successfully!');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setTestResult({ 
        success: false, 
        message: err.response?.data?.message || 'Could not connect to the webhook destination.' 
      });
    } finally {
      setTestingWebhookId(null);
    }
  };

  const handleDeleteWebhook = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the integration "${name}"?`)) {
      return;
    }
    try {
      await API.delete(`/api/webhooks/${id}`);
      setWebhooks(webhooks.filter(w => w._id !== id));
      setSuccess(`Integration "${name}" deleted.`);
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError('Failed to delete integration.');
      setTimeout(() => setError(''), 4000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (formData.eventTypes.length === 0) {
      setError('Please subscribe to at least one event type.');
      return;
    }

    try {
      const response = await API.post('/api/webhooks', formData);
      setWebhooks([response.data, ...webhooks]);
      setSuccess('Integration created successfully!');
      setIsFormOpen(false);
      setFormData({
        name: '',
        url: '',
        eventTypes: ['event.created', 'registration.created', 'attendance.updated', 'forgot.password'],
        isActive: true
      });
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create webhook.');
    }
  };

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-10 font-display text-maroon">Unauthorized access. Admins only.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-white min-h-screen">
      <div className="space-y-8">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-maroon flex items-center gap-2">
              <Activity className="h-8 w-8 text-maroon" /> Workflow Automation
            </h1>
            <p className="text-black opacity-80 mt-1">
              Connect Eventra to n8n, Slack, Discord, or spreadsheets via custom webhooks.
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-maroon text-white font-semibold rounded hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" /> Add n8n Webhook
          </button>
        </div>

        {/* Global Notifications */}
        {success && (
          <div className="p-3 bg-lightgray/10 border border-green-700 text-green-700 text-sm font-semibold rounded flex items-center gap-2">
            <Check className="h-4 w-4" /> {success}
          </div>
        )}
        {error && (
          <div className="p-3 bg-lightgray/10 border border-maroon text-maroon text-sm font-semibold rounded flex items-center gap-2">
            <AlertCircle className="h-4 w-4" /> {error}
          </div>
        )}

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Webhooks Configured List */}
          <div className="lg:col-span-3 space-y-6">
            <div className="border border-lightgray rounded-lg p-6 bg-white space-y-4">
              <h2 className="text-xl font-display font-bold text-maroon flex items-center gap-2">
                <Settings className="h-5 w-5" /> Configured Webhooks
              </h2>
              
              {loading ? (
                <div className="text-center py-8 text-black opacity-60">Loading webhook endpoints...</div>
              ) : webhooks.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-lightgray rounded-lg bg-lightgray/5 space-y-3">
                  <p className="text-black opacity-60 text-sm">No webhooks configured yet.</p>
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="text-xs text-maroon font-semibold border-b border-maroon hover:text-black hover:border-black"
                  >
                    Set up your first automation webhook
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {webhooks.map((webhook) => (
                    <div 
                      key={webhook._id} 
                      className={`border p-4 rounded-lg flex flex-col justify-between gap-4 transition-all ${
                        webhook.isActive ? 'border-lightgray bg-white' : 'border-lightgray/50 bg-lightgray/5 opacity-75'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold font-display text-base text-black">{webhook.name}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                              webhook.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'
                            }`}>
                              {webhook.isActive ? 'Active' : 'Disabled'}
                            </span>
                          </div>
                          <p className="text-xs text-black opacity-65 font-mono break-all mt-1">{webhook.url}</p>
                        </div>
                        
                        {/* Toggle switch */}
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={webhook.isActive} 
                            onChange={() => handleToggleWebhookStatus(webhook)}
                            className="sr-only peer" 
                          />
                          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-maroon"></div>
                        </label>
                      </div>

                      {/* Event Subscriptions */}
                      <div className="flex flex-wrap gap-1.5">
                        {webhook.eventTypes.map((evt) => (
                          <span key={evt} className="text-[10px] border border-maroon/20 bg-maroon/5 text-maroon px-2 py-0.5 rounded">
                            {evt}
                          </span>
                        ))}
                      </div>

                      {/* Webhook Tools */}
                      <div className="border-t border-lightgray/50 pt-3 mt-1 flex justify-between items-center text-xs">
                        <button
                          onClick={() => handleTestWebhook(webhook)}
                          disabled={testingWebhookId !== null}
                          className="flex items-center gap-1.5 px-3 py-1 border border-maroon text-maroon font-semibold rounded hover:bg-maroon hover:text-white disabled:opacity-50 transition-colors"
                        >
                          {testingWebhookId === webhook._id ? (
                            <>Testing...</>
                          ) : (
                            <>
                              <Play className="h-3 w-3" /> Test Webhook
                            </>
                          )}
                        </button>
                        
                        <button
                          onClick={() => handleDeleteWebhook(webhook._id, webhook.name)}
                          className="text-black hover:text-maroon transition-colors"
                          title="Delete Webhook"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Specific webhooks test outcome */}
                      {testResult.success !== null && testingWebhookId === null && (
                        <div className={`mt-2 p-2.5 rounded text-xs border ${
                          testResult.success ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
                        }`}>
                          <p className="font-semibold">{testResult.success ? 'Test Successful!' : 'Test Failed'}</p>
                          <p className="opacity-90">{testResult.message}</p>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Interactive Documentation Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="border border-lightgray rounded-lg p-6 bg-white space-y-6">
              <h2 className="text-xl font-display font-bold text-maroon flex items-center gap-2 border-b border-lightgray pb-3">
                <BookOpen className="h-5 w-5" /> n8n Automation Guide
              </h2>

              <div className="space-y-4 text-sm text-black">
                <div className="space-y-2">
                  <h3 className="font-bold text-maroon text-sm flex items-center gap-1">
                    1. Create Webhook Trigger in n8n
                  </h3>
                  <p className="text-xs leading-relaxed opacity-85">
                    Launch n8n, create a new workflow, and add a <span className="font-semibold">Webhook</span> node.
                    Configure the node to use:
                  </p>
                  <ul className="text-xs list-disc pl-5 space-y-1 opacity-80">
                    <li>Method: <span className="font-semibold">POST</span></li>
                    <li>Response Code: <span className="font-semibold">200</span></li>
                    <li>Respond: <span className="font-semibold">Immediately</span></li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-maroon text-sm">
                    2. Save URL in Eventra
                  </h3>
                  <p className="text-xs leading-relaxed opacity-85">
                    Copy the "Production URL" (or Test URL) from the n8n webhook node, click <span className="font-semibold">Add n8n Webhook</span> here, and paste it.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-maroon text-sm">
                    3. Connect Actions in n8n
                  </h3>
                  <p className="text-xs leading-relaxed opacity-85">
                    Link other nodes (e.g. Gmail/Resend, Google Sheets, Slack, Discord) to your webhook trigger. Map data properties from the incoming payload directly!
                  </p>
                </div>
              </div>

              {/* Payload tabs */}
              <div className="space-y-3 pt-3 border-t border-lightgray">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-black uppercase tracking-wider">Sample JSON Payloads</h3>
                  <a 
                    href="https://n8n.io" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-[10px] text-maroon font-semibold flex items-center gap-0.5 hover:underline"
                  >
                    n8n.io <ExternalLink className="h-2 w-2" />
                  </a>
                </div>

                <div className="flex border-b border-lightgray text-xs">
                  {Object.keys(mockPayloads).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveDocTab(tab)}
                      className={`py-1.5 px-2.5 font-semibold transition-all border-b-2 -mb-[2px] ${
                        activeDocTab === tab 
                          ? 'border-maroon text-maroon' 
                          : 'border-transparent text-black opacity-60 hover:opacity-100'
                      }`}
                    >
                      {tab.replace('.created', '').replace('.updated', '')}
                    </button>
                  ))}
                </div>

                <div className="relative group">
                  <pre className="text-[10px] bg-lightgray/10 p-3 rounded border border-lightgray overflow-x-auto text-black font-mono h-56 max-h-56">
                    {JSON.stringify(mockPayloads[activeDocTab], null, 2)}
                  </pre>
                  
                  <button
                    onClick={() => handleCopy(mockPayloads[activeDocTab], activeDocTab)}
                    className="absolute top-2 right-2 p-1.5 bg-white border border-lightgray rounded text-black opacity-0 group-hover:opacity-100 hover:text-maroon transition-all"
                    title="Copy Sample JSON"
                  >
                    {copiedText === activeDocTab ? (
                      <Check className="h-3.5 w-3.5 text-green-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CREATE WEBHOOK DIALOG MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-lightgray rounded-lg p-6 max-w-lg w-full space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-lightgray pb-3">
              <h3 className="text-xl font-display font-bold text-maroon">Configure n8n Webhook</h3>
              <button 
                onClick={() => setIsFormOpen(false)} 
                className="text-black opacity-60 hover:opacity-100 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-black uppercase">Integration Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. n8n Discord Announcements"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border border-lightgray rounded focus:outline-none focus:border-maroon text-sm bg-white text-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-black uppercase">Webhook Target URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://primary-n8n-instance.com/webhook/..."
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border border-lightgray rounded focus:outline-none focus:border-maroon text-sm bg-white text-black font-mono"
                />
                <p className="text-[10px] text-black opacity-60 mt-1">
                  Ensure this starts with http:// or https://. Testing webhooks on localhost? Use Ngrok or LocalTunnel.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-black uppercase">Subscribe to Events</label>
                <div className="space-y-1.5 text-sm">
                  {[
                    { type: 'event.created', label: 'Event Created', desc: 'Fires when a new admin lists a technical or non-technical event.' },
                    { type: 'registration.created', label: 'Registration Created', desc: 'Fires when a student registers (individual or team) for an event.' },
                    { type: 'attendance.updated', label: 'Attendance Marked', desc: 'Fires when an organizer updates a student status to Present/Absent.' },
                    { type: 'forgot.password', label: 'Forgot Password OTP', desc: 'Fires when a user requests a password reset OTP.' }
                  ].map((evt) => (
                    <label key={evt.type} className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-lightgray/5">
                      <input
                        type="checkbox"
                        checked={formData.eventTypes.includes(evt.type)}
                        onChange={() => handleToggleEvent(evt.type)}
                        className="mt-1 accent-maroon"
                      />
                      <div>
                        <span className="font-semibold text-black text-xs block">{evt.label}</span>
                        <span className="text-[10px] text-black opacity-75">{evt.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-lightgray">
                <button
                  type="submit"
                  className="px-4 py-2 bg-maroon text-white font-semibold rounded text-sm hover:opacity-90"
                >
                  Create Integration
                </button>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 border border-lightgray text-black rounded text-sm hover:bg-lightgray/5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageIntegrations;
