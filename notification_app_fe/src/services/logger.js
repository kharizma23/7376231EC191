export const logActivity = async (stack, level, packageName, message) => {
  const token = import.meta.env.VITE_LOG_TOKEN || '';

  try {
    await fetch('http://4.224.186.213/evaluation-service/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });
  } catch (error) {
    console.warn('Logging failed:', error.message);
  }
};
