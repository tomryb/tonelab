export function getPresetAvailability(
  requiredDeviceIds: readonly string[],
  ownedDeviceIds: ReadonlySet<string>,
) {
  const availableDeviceCount = requiredDeviceIds.filter((id) => ownedDeviceIds.has(id)).length;

  return {
    availableDeviceCount,
    isAvailable: availableDeviceCount === requiredDeviceIds.length,
  };
}
